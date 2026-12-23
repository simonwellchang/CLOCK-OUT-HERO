/* ==========================================================================
 * CLOCK OUT, HERO! — 存檔抽象層（SaveSystem）
 *
 * 預設使用瀏覽器 localStorage（100% 相容既有 'hero-quit-fishing-save-v1' 存檔）。
 * 未來打包為 Steam 桌面版（Electron / Tauri / NW.js）時，只需呼叫：
 *   SaveSystem.setAdapter({ getItem, setItem, removeItem })
 * 即可無痛接上本機 JSON 存檔與 Steam Cloud 雲端同步，無需改動遊戲主程式！
 * ========================================================================== */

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

    /** 切換儲存後端（例如 Electron fs / Steam Cloud） */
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

    /** 取得目前使用中的儲存後端名稱 */
    getAdapterName: function () {
      return activeAdapter && activeAdapter.name ? activeAdapter.name : 'custom';
    },

    /** 讀取存檔，失敗或損壞時安全回傳 null */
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

    /** 寫入存檔，回傳是否成功 */
    save: function (data, key) {
      try {
        if (!data || typeof data !== 'object') return false;
        activeAdapter.setItem(key || DEFAULT_KEY, JSON.stringify(data));
        return true;
      } catch (e) {
        return false;
      }
    },

    /** 清除存檔 */
    clear: function (key) {
      try {
        activeAdapter.removeItem(key || DEFAULT_KEY);
        return true;
      } catch (e) {
        return false;
      }
    },

    /** 匯出格式化 JSON 字串（備份／除錯用） */
    exportJson: function (key) {
      var data = this.load(key);
      return data ? JSON.stringify(data, null, 2) : '';
    },

    /** 驗證並匯入 JSON 備份字串 */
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
