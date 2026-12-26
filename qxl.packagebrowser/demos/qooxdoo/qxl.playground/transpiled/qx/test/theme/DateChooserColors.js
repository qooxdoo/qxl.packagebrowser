function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e["return"]; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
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
      "qx.util.ColorUtil": {},
      "qx.theme.Simple": {},
      "qx.theme.Indigo": {},
      "qx.theme.IndigoDark": {},
      "qx.theme.Modern": {},
      "qx.theme.Classic": {},
      "qx.theme.TangibleLight": {},
      "qx.theme.TangibleDark": {}
    }
  };
  qx.Bootstrap.executePendingDefers($$dbClassInfo);
  /* ************************************************************************
  
     qooxdoo - the new era of web development
  
     http://qooxdoo.org
  
     License:
       MIT: https://opensource.org/licenses/MIT
       See the LICENSE file in the project's top-level directory for details.
  
  ************************************************************************ */

  /**
   * Checks that every color which the date chooser appearances of a theme use
   * is defined in the color theme of the same theme.
   */
  qx.Class.define("qx.test.theme.DateChooserColors", {
    extend: qx.dev.unit.TestCase,
    statics: {
      STATES: ["disabled", "selected", "hovered", "pressed", "focused", "invalid", "weekend", "otherMonth", "today", "header", "lastYear", "lastMonth", "nextYear", "nextMonth"],
      COLOR_KEYS: ["textColor", "backgroundColor"]
    },
    members: {
      /**
       * Returns the style functions of the appearance entries whose id starts
       * with a prefix; the entries of an extended theme are inherited through
       * the prototype chain.
       *
       * @param theme {qx.Theme} the appearance theme
       * @param prefix {String} the prefix of the appearance ids
       * @return {Map} style functions by appearance id
       */
      __P_272_0: function __P_272_0(theme, prefix) {
        var styles = {};
        for (var id in theme.appearances) {
          var entry = theme.appearances[id];
          if (id.startsWith(prefix) && entry.style) {
            styles[id] = entry.style;
          }
        }
        return styles;
      },
      __P_272_1: function __P_272_1(metaTheme) {
        var colors = metaTheme.meta.color.colors;
        var styles = this.__P_272_0(metaTheme.meta.appearance, "datechooser");
        var stateMaps = [{}];
        var _iterator = _createForOfIteratorHelper(qx.test.theme.DateChooserColors.STATES),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var state = _step.value;
            stateMaps.push(_defineProperty({}, state, true));
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        var missing = [];
        for (var id in styles) {
          var _iterator2 = _createForOfIteratorHelper(stateMaps),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var states = _step2.value;
              var style = styles[id](states, {}) || {};
              var _iterator3 = _createForOfIteratorHelper(qx.test.theme.DateChooserColors.COLOR_KEYS),
                _step3;
              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  var key = _step3.value;
                  var color = style[key];
                  if (typeof color == "string" && !(color in colors) && !qx.util.ColorUtil.isCssString(color)) {
                    var msg = id + " " + key + ": " + color;
                    if (!missing.includes(msg)) {
                      missing.push(msg);
                    }
                  }
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }
        this.assertArrayEquals([], missing, metaTheme.name + " uses undefined colors: " + missing.join(", "));
      },
      testSimple: function testSimple() {
        this.__P_272_1(qx.theme.Simple);
      },
      testIndigo: function testIndigo() {
        this.__P_272_1(qx.theme.Indigo);
      },
      testIndigoDark: function testIndigoDark() {
        this.__P_272_1(qx.theme.IndigoDark);
      },
      testModern: function testModern() {
        this.__P_272_1(qx.theme.Modern);
      },
      testClassic: function testClassic() {
        this.__P_272_1(qx.theme.Classic);
      },
      testTangibleLight: function testTangibleLight() {
        this.__P_272_1(qx.theme.TangibleLight);
      },
      testTangibleDark: function testTangibleDark() {
        this.__P_272_1(qx.theme.TangibleDark);
      }
    }
  });
  qx.test.theme.DateChooserColors.$$dbClassInfo = $$dbClassInfo;
})();
