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
      "qx.ui.treevirtual.TreeVirtual": {},
      "qx.event.type.Dom": {}
    }
  };
  qx.Bootstrap.executePendingDefers($$dbClassInfo);
  /* ************************************************************************
  
     qooxdoo - the new era of web development
  
     http://qooxdoo.org
  
     Copyright:
       2026 qooxdoo contributors
  
     License:
       MIT: https://opensource.org/licenses/MIT
       See the LICENSE file in the project's top-level directory for details.
  
  ************************************************************************ */

  /**
   * Tests for the row lookups that have to tolerate a row index outliving the row
   * it points at. Collapsing a branch rebuilds the row array shorter, and
   * SimpleTreeDataModel.getNode() throws on an index past the end rather than
   * returning nothing.
   *
   * The focused row is the case that is reachable by construction: the tree's
   * dataChanged event carries no removeStart/removeCount, so Table's "remove
   * focus if the focused row has been removed" branch never runs for a tree.
   */
  qx.Class.define("qx.test.ui.treevirtual.TreeVirtual", {
    extend: qx.dev.unit.TestCase,
    members: {
      __P_152_0: null,
      __P_152_1: null,
      setUp: function setUp() {
        this.__P_152_0 = new qx.ui.treevirtual.TreeVirtual(["Tree"]);
        var dataModel = this.__P_152_0.getDataModel();
        // Node 0 is the model's own hidden root, so the visible rows start here.
        this.__P_152_1 = dataModel.addBranch(null, "root", true);
        dataModel.addLeaf(this.__P_152_1, "one");
        dataModel.addLeaf(this.__P_152_1, "two");
        dataModel.setData();
      },
      tearDown: function tearDown() {
        this.__P_152_0.destroy();
        this.__P_152_0 = null;
      },
      testFocusedNodeIsNullOnceItsRowIsGone: function testFocusedNodeIsNullOnceItsRowIsGone() {
        this.__P_152_0.setFocusedCell(0, 2, false);
        this.assertNotNull(this.__P_152_0._getFocusedNode(), "the leaf resolves while it exists");
        this.__P_152_2();
        this.assertEquals(2, this.__P_152_0.getFocusedRow(), "a collapse leaves the focus where it was");
        this.assertNull(this.__P_152_0._getFocusedNode(), "so the focused row no longer resolves to a node");
      },
      testFocusedNodeIsNullWhenNothingIsFocused: function testFocusedNodeIsNullWhenNothingIsFocused() {
        // The focused row starts unset, and `null >= 0` is true, so a bounds
        // check alone lets it through to a missing row-array entry.
        this.assertNull(this.__P_152_0.getFocusedRow(), "nothing is focused yet");
        this.assertNull(this.__P_152_0._getFocusedNode(), "and nothing resolves");
      },
      testKeyboardNavigationSurvivesAStaleFocus: function testKeyboardNavigationSurvivesAStaleFocus() {
        this.__P_152_0.setFocusedCell(0, 2, false);
        this.__P_152_2();

        // Every key that reaches for the focused node: Enter toggles it, the Ctrl
        // pair opens/closes it, the Shift pair walks to its parent / first child.
        // Each used to throw here.
        this.__P_152_3().forEach(function (key) {
          this.__P_152_0.setFocusedCell(0, 2, false);
          this.__P_152_0._onKeyDown(this.__P_152_4(key[0], key[1]));
        }, this);

        // Not a requirement, just what the code does today: the guard stops the
        // throw, it doesn't reconcile the focus onto a row that exists. If focus
        // reconciliation lands later this assertion is what will go red.
        this.assertEquals(2, this.__P_152_0.getFocusedRow(), "the focus is left where it was");
      },
      testTapSelectionSurvivesAStaleFocus: function testTapSelectionSurvivesAStaleFocus() {
        this.__P_152_0.setFocusedCell(0, 2, false);
        this.__P_152_2();

        // The selection manager resolves the focused node to decide whether the
        // press hit the open/close button.
        var handled = this.__P_152_0.getSelectionManager()._handleSelectEvent(0, this.__P_152_4("Space", 0));
        this.assertUndefined(handled, "the press falls through to the normal selection");
      },
      testCalculatedSelectionSkipsRowsTheModelNoLongerHas: function testCalculatedSelectionSkipsRowsTheModelNoLongerHas() {
        var dataModel = this.__P_152_0.getDataModel();
        this.assertEquals(3, dataModel.getRowCount(), "root plus its two leaves");
        this.__P_152_2();

        // Selecting a row the model has dropped used to throw out of getNode()
        // ("this._rowArr row (2) out of bounds"), by way of _onSelectionChanged.
        this.__P_152_0.getSelectionModel().setSelectionInterval(2, 2);
        this.assertArrayEquals([], this.__P_152_0._calculateSelectedNodes(), "a selection pointing past the end selects nothing");
      },
      // Guards against an over-eager bounds check rejecting a row that is there.
      testCalculatedSelectionKeepsARowThatStillExists: function testCalculatedSelectionKeepsARowThatStillExists() {
        this.__P_152_0.getSelectionModel().setSelectionInterval(0, 0);
        var selected = this.__P_152_0._calculateSelectedNodes();
        this.assertEquals(1, selected.length, "a live row still resolves");
        this.assertEquals("root", selected[0].label);
      },
      /** Every key combination that resolves the focused node. */__P_152_3: function __P_152_3() {
        var dom = qx.event.type.Dom;
        return [["Enter", 0], ["Left", dom.CTRL_MASK], ["Right", dom.CTRL_MASK], ["Left", dom.SHIFT_MASK], ["Right", dom.SHIFT_MASK]];
      },
      /** A stand-in for the key sequence the handlers under test read. */__P_152_4: function __P_152_4(identifier, modifiers) {
        var dom = qx.event.type.Dom;
        return {
          getKeyIdentifier: function getKeyIdentifier() {
            return identifier;
          },
          getModifiers: function getModifiers() {
            return modifiers;
          },
          isShiftPressed: function isShiftPressed() {
            return (modifiers & dom.SHIFT_MASK) !== 0;
          },
          isCtrlOrCommandPressed: function isCtrlOrCommandPressed() {
            return (modifiers & dom.CTRL_MASK) !== 0;
          },
          preventDefault: function preventDefault() {},
          stopPropagation: function stopPropagation() {}
        };
      },
      /** Drop the leaves, leaving the row array shorter than the selection. */__P_152_2: function __P_152_2() {
        var dataModel = this.__P_152_0.getDataModel();
        dataModel.prune(this.__P_152_1, false);
        dataModel.setData();
        this.assertEquals(1, dataModel.getRowCount(), "only the root is left");
      }
    }
  });
  qx.test.ui.treevirtual.TreeVirtual.$$dbClassInfo = $$dbClassInfo;
})();
