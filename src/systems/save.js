(function (global) {
'use strict';
var DEFAULT_KEY = 'hero-quit-fishing-save-v1';
var localStorageAdapter = {
name: 'localStorage',
getItem: function (key) {
return global.localStorage ? global.localStorage.getItem(key) : null;
},
setItem: function (key, value) {
if (global.localStorage) global.localStorage.setItem(key, value);
},
removeItem: function (key) {
if (global.localStorage) global.localStorage.removeItem(key);
}
};
var activeAdapter = localStorageAdapter;
var SaveSystem = {
key: DEFAULT_KEY,
setAdapter: function (adapter) {
if (
adapter &&
typeof adapter.getItem === 'function' &&
typeof adapter.setItem === 'function' &&
typeof adapter.removeItem === 'function'
) {
activeAdapter = adapter;
return true;
}
return false;
},
getAdapterName: function () {
return activeAdapter && activeAdapter.name ? activeAdapter.name : 'custom';
},
load: function (key) {
try {
var raw = activeAdapter.getItem(key || DEFAULT_KEY);
if (!raw) return null;
var parsed = JSON.parse(raw);
return (parsed && typeof parsed === 'object') ? parsed : null;
} catch (e) {
return null;
}
},
save: function (data, key) {
try {
if (!data || typeof data !== 'object') return false;
activeAdapter.setItem(key || DEFAULT_KEY, JSON.stringify(data));
return true;
} catch (e) {
return false;
}
},
clear: function (key) {
try {
activeAdapter.removeItem(key || DEFAULT_KEY);
return true;
} catch (e) {
return false;
}
},
exportJson: function (key) {
var data = this.load(key);
return data ? JSON.stringify(data, null, 2) : '';
},
importJson: function (jsonString, key) {
try {
var parsed = JSON.parse(jsonString);
if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
return this.save(parsed, key);
} catch (e) {
return false;
}
}
};
global.SAVE_KEY = DEFAULT_KEY;
global.SaveSystem = SaveSystem;
})(window);