function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
      "qx.test.event.MockHandler": {},
      "qx.event.type.Event": {},
      "qx.core.Object": {},
      "qx.data.Array": {}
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

  /**
   * @ignore(Foo)
   * @ignore(WeakRef)
   */

  /* global Foo, WeakRef */
  qx.Class.define("qx.test.event.Registration", {
    extend: qx.dev.unit.TestCase,
    events: {
      $test: "qx.event.type.Event"
    },
    members: {
      testAddRemoveListener: function testAddRemoveListener() {
        var target = this;
        var type = "$test";
        var capture = false;
        var Reg = qx.event.Registration;
        var mgr = Reg.getManager(target);
        var handler = mgr.findHandler(target, type);
        this.assertInstance(handler, qx.test.event.MockHandler);
        var fired = [false, false];
        var listener1 = function listener1(e) {
          fired[0] = true;
        };
        var listener2 = function listener2(e) {
          fired[1] = true;
        };

        // first add with this type/target
        handler.calls = [];
        Reg.addListener(target, type, listener1, this, capture);
        this.assertEquals(1, handler.calls.length);
        this.assertArrayEquals(["registerEvent", target, type, capture], handler.calls[0]);
        Reg.fireEvent(target, type, qx.event.type.Event, []);
        this.assertArrayEquals([true, false], fired);

        // second add with this type/target
        handler.calls = [];
        fired = [false, false];
        Reg.addListener(target, type, listener2, this, capture);
        this.assertEquals(0, handler.calls.length);
        Reg.fireEvent(target, type, qx.event.type.Event, []);
        this.assertArrayEquals([true, true], fired);

        // remove first handler
        handler.calls = [];
        fired = [false, false];
        Reg.removeListener(target, type, listener1, this, capture);
        this.assertEquals(0, handler.calls.length);
        Reg.fireEvent(target, type, qx.event.type.Event, []);
        this.assertArrayEquals([false, true], fired);

        // remove second handler
        handler.calls = [];
        fired = [false, false];
        Reg.removeListener(target, type, listener2, this, capture);
        this.assertEquals(1, handler.calls.length);
        this.assertArrayEquals(["unregisterEvent", target, type, capture], handler.calls[0]);
        Reg.fireEvent(target, type, qx.event.type.Event, []);
        this.assertArrayEquals([false, false], fired);
      },
      testAddRemoveListenerById: function testAddRemoveListenerById() {
        var target = this;
        var type = "$test";
        var capture = false;
        var Reg = qx.event.Registration;
        var mgr = Reg.getManager(target);
        var handler = mgr.findHandler(target, type);
        var fired = [false, false];
        var listener1 = function listener1(e) {
          fired[0] = true;
        };
        var listener2 = function listener2(e) {
          fired[1] = true;
        };
        var id1 = Reg.addListener(target, type, listener1, this, capture);
        this.assertNotNull(id1);
        var id2 = Reg.addListener(target, type, listener2, this, capture);
        this.assertNotNull(id2);

        // remove first handler
        handler.calls = [];
        fired = [false, false];
        Reg.removeListenerById(target, id1);
        this.assertEquals(0, handler.calls.length);
        Reg.fireEvent(target, type, qx.event.type.Event, []);
        this.assertArrayEquals([false, true], fired);

        // remove second handler
        handler.calls = [];
        fired = [false, false];
        Reg.removeListenerById(target, id2);
        this.assertEquals(1, handler.calls.length);
        this.assertArrayEquals(["unregisterEvent", target, type, capture], handler.calls[0]);
        Reg.fireEvent(target, type, qx.event.type.Event, []);
        this.assertArrayEquals([false, false], fired);
      },
      /**
       * Defines the target class the addListenerOnce tests fire on, on first use:
       * the compiler takes one class per file, and several tests need it.
       *
       * @ignore(Foo)
       */
      __P_248_0: function __P_248_0() {
        if (!qx.Class.getByName("Foo")) {
          qx.Class.define("Foo", {
            extend: qx.core.Object,
            events: {
              bar: "qx.event.type.Event"
            },
            members: {
              fireBar: function fireBar() {
                this.fireDataEvent("bar");
              },
              /** A listener shared by every instance, as in BUG #10887 */onBar: function onBar(e) {}
            }
          });
        }
      },
      /**
       * @param target {qx.core.Object} the event target
       * @param type {String} name of the event type
       * @return {Integer} registrations the event registry holds for the bubbling
       *   phase of that type
       */
      __P_248_1: function __P_248_1(target, type) {
        var listeners = qx.event.Registration.getManager(target).getListeners(target, type, false);
        return listeners ? listeners.length : 0;
      },
      /**
       * The invariant {@link qx.core.MEvent#addListenerOnce} has to keep: the
       * registry entry is the only place a registration lives, so once it has
       * ended nothing is left on the listener function, which may be shared
       * between targets and would then outlive every one of them [BUG #10887],
       * and nothing is left on the target either.
       *
       * @param listener {Function} the function passed to addListenerOnce
       * @param target {qx.core.Object} the event target
       * @param targetKeys {String[]} the target's own keys before the registration
       * @return {String[]} what the registration left outside the registry
       */
      __P_248_2: function __P_248_2(listener, target, targetKeys) {
        return Object.keys(listener).concat(Object.keys(target).filter(function (key) {
          return !targetKeys.includes(key);
        }));
      },
      "test addListenerOnce: same callback": function test_addListenerOnce_same_callback() {
        this.__P_248_0();
        var f1 = new Foo();
        var f2 = new Foo();
        var called = {};
        called[f1.toHashCode()] = 0;
        called[f2.toHashCode()] = 0;
        var callback = function callback(e) {
          called[this.toHashCode()]++;
        };
        f1.addListenerOnce("bar", callback, f1);
        f2.addListenerOnce("bar", callback, f2);
        f1.fireBar();
        f2.fireBar();
        f1.fireBar();
        f2.fireBar();
        this.assertEquals(1, called[f1.toHashCode()]);
        this.assertEquals(1, called[f2.toHashCode()]);
      },
      "test addListenerOnce: the registration is gone once it has fired": function test_addListenerOnce_the_registration_is_gone_once_it_has_fired() {
        this.__P_248_0();
        var target = new Foo();
        target.toHashCode(); // the hash is not leftover state, so take it first
        var targetKeys = Object.keys(target);
        var calls = 0;
        var listener = function listener(e) {
          calls++;
        };
        target.addListenerOnce("bar", listener, target);
        this.assertEquals(1, this.__P_248_1(target, "bar"));
        target.fireBar();
        target.fireBar();
        this.assertEquals(1, calls, "the listener did not run exactly once");
        this.assertEquals(0, this.__P_248_1(target, "bar"), "the fired registration is still in the registry");
        var left = this.__P_248_2(listener, target, targetKeys);
        this.assertArrayEquals([], left, "firing left [" + left.join(", ") + "] outside the registry");
        target.dispose();
      },
      "test addListenerOnce: the registration is gone after removeListener": function test_addListenerOnce_the_registration_is_gone_after_removeListener() {
        this.__P_248_0();
        var target = new Foo();
        target.toHashCode();
        var targetKeys = Object.keys(target);
        var calls = 0;
        var listener = function listener(e) {
          calls++;
        };
        target.addListenerOnce("bar", listener, target);
        this.assertTrue(target.removeListener("bar", listener, target));
        target.fireBar();
        this.assertEquals(0, calls, "the removed listener ran");
        this.assertEquals(0, this.__P_248_1(target, "bar"), "the removed registration is still in the registry");
        var left = this.__P_248_2(listener, target, targetKeys);
        this.assertArrayEquals([], left, "removeListener left [" + left.join(", ") + "] outside the registry");
        target.dispose();
      },
      "test addListenerOnce: the registration is gone after removeListenerById": function test_addListenerOnce_the_registration_is_gone_after_removeListenerById() {
        this.__P_248_0();
        var target = new Foo();
        target.toHashCode();
        var targetKeys = Object.keys(target);
        var calls = 0;
        var listener = function listener(e) {
          calls++;
        };
        var id = target.addListenerOnce("bar", listener, target);
        this.assertTrue(target.removeListenerById(id));
        target.fireBar();
        this.assertEquals(0, calls, "the removed listener ran");
        this.assertEquals(0, this.__P_248_1(target, "bar"), "the removed registration is still in the registry");
        var left = this.__P_248_2(listener, target, targetKeys);
        this.assertArrayEquals([], left, "removeListenerById left [" + left.join(", ") + "] outside the registry");
        target.dispose();
      },
      "test addListenerOnce: the same listener added twice for one type": function test_addListenerOnce_the_same_listener_added_twice_for_one_type() {
        this.__P_248_0();
        var target = new Foo();
        var calls = 0;
        var listener = function listener(e) {
          calls++;
        };
        target.addListenerOnce("bar", listener, target);
        target.addListenerOnce("bar", listener, target);
        this.assertEquals(2, this.__P_248_1(target, "bar"), "the second registration replaced the first");

        // one call removes every registration that matches, wrapped or not
        this.assertTrue(target.removeListener("bar", listener, target));
        this.assertEquals(0, this.__P_248_1(target, "bar"), "a registration survived removeListener");
        target.fireBar();
        this.assertEquals(0, calls, "a removed listener ran");
        target.dispose();
      },
      "test addListenerOnce: a shared listener does not retain its targets": function test_addListenerOnce_a_shared_listener_does_not_retain_its_targets() {
        var _this = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var listener, refs, target, i, alive;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                if (typeof WeakRef !== "function" || typeof window.gc !== "function") {
                  _this.skip("needs WeakRef and a browser started with --expose-gc");
                }
                _this.__P_248_0();
                listener = Foo.prototype.onBar;
                refs = [];
                for (i = 0; i < 20; i++) {
                  target = new Foo();
                  target.addListenerOnce("bar", listener, target);
                  if (i % 2) {
                    target.fireBar();
                  }
                  refs.push(new WeakRef(target));
                  target.dispose();
                }
                target = null;

                // a WeakRef keeps its target alive for the rest of the current job
                _context.n = 1;
                return new Promise(function (resolve) {
                  return window.setTimeout(resolve, 50);
                });
              case 1:
                window.gc();
                alive = refs.filter(function (ref) {
                  return ref.deref() !== undefined;
                });
                _this.assertEquals(0, alive.length, alive.length + " of 20 disposed targets are still reachable");
              case 2:
                return _context.a(2);
            }
          }, _callee);
        }))();
      },
      /**
       * Registers two listeners that record that they ran.
       *
       * @param ran {Array} collects the name of every listener that ran
       * @return {qx.data.Array} the target the listeners were added to
       */
      __P_248_3: function __P_248_3(ran) {
        var target = new qx.data.Array();
        target.addListener("change", function (e) {
          ran.push("A");
        });
        target.addListener("change", function (e) {
          ran.push("B");
        });
        return target;
      },
      "test getListeners: the result is a copy": function test_getListeners_the_result_is_a_copy() {
        var ran = [];
        var target = this.__P_248_3(ran);
        var manager = qx.event.Registration.getManager(target);
        var copy = manager.getListeners(target, "change", false);
        this.assertEquals(2, copy.length);
        copy.splice(0, 1);
        delete copy[0];
        copy.length = 0;
        target.push(1);
        this.assertEquals("AB", ran.join(""), "a listener was unregistered");
        this.assertEquals(2, manager.getListeners(target, "change", false).length, "the registry was changed");
        target.dispose();
      },
      "test getAllListeners: the result is a copy": function test_getAllListeners_the_result_is_a_copy() {
        var ran = [];
        var target = this.__P_248_3(ran);
        var manager = qx.event.Registration.getManager(target);
        var copy = manager.getAllListeners()[target.toHashCode()]["change|bubble"];
        this.assertEquals(2, copy.length);
        copy.splice(0, 1);
        target.push(1);
        this.assertEquals("AB", ran.join(""), "a listener was unregistered");
        target.dispose();
      }
    }
  });
  qx.test.event.Registration.$$dbClassInfo = $$dbClassInfo;
})();
