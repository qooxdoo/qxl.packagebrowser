(function () {
  var $$dbClassInfo = {
    "dependsOn": {
      "qx.Class": {
        "usage": "dynamic",
        "require": true
      },
      "qx.dev.unit.TestCase": {
        "require": true
      },
      "qx.event.Registration": {},
      "qx.bom.Shortcut": {}
    }
  };
  qx.Bootstrap.executePendingDefers($$dbClassInfo);
  /* ************************************************************************
  
     qooxdoo - the new era of web development
  
     http://qooxdoo.org
  
     Copyright:
       2025 Tartan Solutions Inc, https://www.tartansolutions.com
  
     License:
       MIT: https://opensource.org/licenses/MIT
       See the LICENSE file in the project's top-level directory for details.
  
     Authors:
       * Pat Buxton (rad-pat)
  
  ************************************************************************ */

  qx.Class.define("qx.test.bom.Shortcut", {
    extend: qx.dev.unit.TestCase,
    members: {
      /**
       * Number of listeners of the given type currently registered on
       * <code>document.documentElement</code>.
       *
       * @param type {String} event type
       * @return {Integer} number of listeners
       */
      __P_212_0: function __P_212_0(type) {
        var el = document.documentElement;
        var listeners = qx.event.Registration.getManager(el).getListeners(el, type, false);
        return listeners ? listeners.length : 0;
      },
      /**
       * Snapshot of the keydown and keypress listener counts.
       *
       * @return {Map} map with a <code>keydown</code> and a
       *    <code>keypress</code> count
       */
      __P_212_1: function __P_212_1() {
        return {
          keydown: this.__P_212_0("keydown"),
          keypress: this.__P_212_0("keypress")
        };
      },
      /**
       * Asserts that the key listener counts moved by the expected amount.
       *
       * @param before {Map} snapshot taken before
       * @param delta {Integer} expected change
       */
      __P_212_2: function __P_212_2(before, delta) {
        var now = this.__P_212_1();
        this.assertEquals(before.keydown + delta, now.keydown, "keydown listeners");
        this.assertEquals(before.keypress + delta, now.keypress, "keypress listeners");
      },
      testNoListenersWithoutShortcut: function testNoListenersWithoutShortcut() {
        var before = this.__P_212_1();
        var shortcuts = [];
        for (var i = 0; i < 5; i++) {
          shortcuts.push(new qx.bom.Shortcut());
        }
        this.__P_212_2(before, 0);
        shortcuts.forEach(function (shortcut) {
          shortcut.dispose();
        });
        this.__P_212_2(before, 0);
      },
      testListenersWhileShortcutSet: function testListenersWhileShortcutSet() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut("Control+K");
        this.__P_212_2(before, 1);
        shortcut.dispose();
        this.__P_212_2(before, 0);
      },
      testSettingShortcutAddsListeners: function testSettingShortcutAddsListeners() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut();
        this.__P_212_2(before, 0);
        shortcut.setShortcut("Control+K");
        this.__P_212_2(before, 1);
        shortcut.dispose();
        this.__P_212_2(before, 0);
      },
      testDisablingRemovesListeners: function testDisablingRemovesListeners() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut("Control+K");
        shortcut.setEnabled(false);
        this.__P_212_2(before, 0);
        shortcut.setEnabled(true);
        this.__P_212_2(before, 1);
        shortcut.dispose();
        this.__P_212_2(before, 0);
      },
      testSetShortcutNullClearsKey: function testSetShortcutNullClearsKey() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut("Control+K");
        shortcut.setShortcut(null);
        this.assertNull(shortcut.getShortcut());
        this.assertEquals("", shortcut.toString());
        this.__P_212_2(before, 0);
        shortcut.dispose();
      },
      testResetShortcutClearsKey: function testResetShortcutClearsKey() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut("Control+K");
        shortcut.resetShortcut();
        this.assertNull(shortcut.getShortcut());
        this.assertEquals("", shortcut.toString());
        this.__P_212_2(before, 0);
        shortcut.dispose();
      },
      testSetShortcutEmptyStringClearsKey: function testSetShortcutEmptyStringClearsKey() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut("Control+K");
        shortcut.setShortcut("");
        this.assertEquals("", shortcut.getShortcut());
        this.assertEquals("", shortcut.toString());
        this.__P_212_2(before, 0);
        shortcut.dispose();
      },
      testShortcutCanBeSetAgainAfterClearing: function testShortcutCanBeSetAgainAfterClearing() {
        var before = this.__P_212_1();
        var shortcut = new qx.bom.Shortcut("Control+K");
        shortcut.setShortcut(null);
        shortcut.setShortcut("Alt+F1");
        this.assertEquals("Alt+F1", shortcut.getShortcut());
        this.__P_212_2(before, 1);
        shortcut.dispose();
        this.__P_212_2(before, 0);
      }
    }
  });
  qx.test.bom.Shortcut.$$dbClassInfo = $$dbClassInfo;
})();
