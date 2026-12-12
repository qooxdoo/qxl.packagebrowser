(function () {
  var $$dbClassInfo = {
    "dependsOn": {
      "qx.Class": {
        "usage": "dynamic",
        "require": true
      },
      "qx.test.ui.LayoutTestCase": {
        "require": true
      },
      "qx.ui.table.model.Simple": {},
      "qx.ui.table.Table": {},
      "qx.ui.table.rowrenderer.Default": {},
      "qx.ui.treevirtual.TreeVirtual": {},
      "qx.ui.table.columnmodel.Basic": {}
    }
  };
  qx.Bootstrap.executePendingDefers($$dbClassInfo);
  /* ************************************************************************
  
     qooxdoo - the new era of web development
  
     http://qooxdoo.org
  
     Copyright:
       2007-2008 1&1 Internet AG, Germany, http://www.1und1.de
  
     License:
       MIT: https://opensource.org/licenses/MIT
       See the LICENSE file in the project's top-level directory for details.
  
     Authors:
       * Fabian Jakobs (fjakobs)
  
  ************************************************************************ */

  qx.Class.define("qx.test.ui.table.Dispose", {
    extend: qx.test.ui.LayoutTestCase,
    members: {
      createModel: function createModel() {
        var tableModel = new qx.ui.table.model.Simple();
        tableModel.setColumns(["ID", "A number", "A date", "Boolean"]);
        tableModel.setData(this.createRandomRows(200));
        return tableModel;
      },
      createRandomRows: function createRandomRows(rowCount) {
        var rowData = [];
        var now = new Date().getTime();
        var dateRange = 34560000000; // 400 days
        var nextId = 0;
        for (var row = 0; row < rowCount; row++) {
          var date = new Date(now + Math.random() * dateRange - dateRange / 2);
          rowData.push([nextId++, Math.random() * 10000, date, Math.random() > 0.5]);
        }
        return rowData;
      },
      testSimple: function testSimple() {
        this.assertDestroy(function () {
          // table
          var model = this.createModel();
          var table = new qx.ui.table.Table(model);
          this.getRoot().add(table);
          this.flush();
          table.destroy();
          model.dispose();
        }, this, "Dispose simple table");
      },
      changeModel: function changeModel(table) {
        var model = table.getTableModel();
        table.setTableModel(this.createModel());
        model.dispose();
      },
      testChangeModel: function testChangeModel() {
        this.assertDestroy(function () {
          // table
          var table = new qx.ui.table.Table(this.createModel());
          this.changeModel(table);
          this.getRoot().add(table);
          this.flush();
          this.changeModel(table);
          var model = table.getTableModel();
          table.destroy();
          model.dispose();
        }, this, "Dispose table with changed model");
      },
      testReplacedDefaultRowRenderer: function testReplacedDefaultRowRenderer() {
        this.assertDestroy(function () {
          var table = new qx.ui.table.Table(this.createModel());
          table.setDataRowRenderer(new qx.ui.table.rowrenderer.Default(table));
          var model = table.getTableModel();
          table.destroy();
          model.dispose();
        }, this, "Dispose table whose default row renderer was replaced");
      },
      testTreeVirtual: function testTreeVirtual() {
        this.assertDestroy(function () {
          // A Basic column model keeps this about the row renderer: the
          // default Resize model has a leak of its own.
          var tree = new qx.ui.treevirtual.TreeVirtual(["Tree"], {
            tableColumnModel: function tableColumnModel(obj) {
              return new qx.ui.table.columnmodel.Basic(obj);
            }
          });
          var model = tree.getTableModel();
          tree.destroy();
          model.dispose();
        }, this, "Dispose tree, which replaces the default row renderer");
      },
      testReplacedSuppliedRowRenderer: function testReplacedSuppliedRowRenderer() {
        this.assertDestroy(function () {
          var table = new qx.ui.table.Table(this.createModel());
          table.setDataRowRenderer(new qx.ui.table.rowrenderer.Default());
          table.setDataRowRenderer(new qx.ui.table.rowrenderer.Default());
          var model = table.getTableModel();
          table.destroy();
          model.dispose();
        }, this, "Dispose table whose supplied row renderer was replaced");
      },
      testSettingTheCurrentRowRendererAgainKeepsIt: function testSettingTheCurrentRowRendererAgainKeepsIt() {
        var table = new qx.ui.table.Table(this.createModel());
        var renderer = table.getDataRowRenderer();
        table.setDataRowRenderer(renderer);
        this.assertFalse(renderer.isDisposed());
        var model = table.getTableModel();
        table.destroy();
        model.dispose();
      }
    }
  });
  qx.test.ui.table.Dispose.$$dbClassInfo = $$dbClassInfo;
})();
