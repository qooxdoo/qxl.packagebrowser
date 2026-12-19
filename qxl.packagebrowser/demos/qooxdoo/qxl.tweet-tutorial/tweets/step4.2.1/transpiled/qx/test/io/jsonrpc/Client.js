function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
(function () {
  var $$dbClassInfo = {
    "dependsOn": {
      "qx.core.Environment": {
        "defer": "load",
        "require": true
      },
      "qx.Class": {
        "usage": "dynamic",
        "require": true
      },
      "qx.dev.unit.TestCase": {
        "require": true
      },
      "qx.dev.unit.MMock": {
        "require": true
      },
      "qx.test.io.MAssert": {
        "require": true
      },
      "qx.dev.unit.Sinon": {},
      "qx.io.jsonrpc.protocol.Request": {},
      "qx.io.request.Xhr": {},
      "qx.lang.Type": {},
      "qx.io.exception.Exception": {},
      "qx.io.jsonrpc.Client": {},
      "qx.io.exception.Transport": {},
      "qx.io.exception.Protocol": {},
      "qx.io.transport.Xhr": {},
      "qx.event.Timer": {},
      "qx.io.request.authentication.Bearer": {},
      "qx.lang.Json": {},
      "qx.io.jsonrpc.protocol.Result": {},
      "qx.io.jsonrpc.protocol.Batch": {},
      "qx.Promise": {},
      "qx.io.exception.Cancel": {}
    },
    "environment": {
      "provided": [],
      "required": {
        "qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest": {},
        "qx.environment.allowRuntimeMutations": {}
      }
    }
  };
  qx.Bootstrap.executePendingDefers($$dbClassInfo);
  /* ************************************************************************
  
     qooxdoo - the new era of web development
  
     http://qooxdoo.org
  
     Copyright:
       2004-2011 1&1 Internet AG, Germany, http://www.1und1.de & contributors
  
     License:
       MIT: https://opensource.org/licenses/MIT
       See the LICENSE file in the project's top-level directory for details.
  
     Authors:
       * Tristan Koch (tristankoch)
       * Christian Boulanger (cboulanger)
  
  ************************************************************************ */

  /**
   * Tests for qx.io.jsonrpc.Client with a qx.test.io.request.Xhr transport
   */
  qx.Class.define("qx.test.io.jsonrpc.Client", {
    extend: qx.dev.unit.TestCase,
    include: [qx.dev.unit.MMock, qx.test.io.MAssert],
    members: {
      setUp: function setUp() {
        this.sinon = qx.dev.unit.Sinon.getSinon();
        this.setUpRequest();
        this.setUpFakeTransport();
        qx.io.jsonrpc.protocol.Request.resetId();
      },
      setUpRequest: function setUpRequest() {
        this.req && this.req.dispose();
        this.req = new qx.io.request.Xhr();
        this.req.setUrl("url");
      },
      setUpFakeTransport: function setUpFakeTransport() {
        if (this.transport && this.transport.send.restore) {
          return;
        }
        this.transport = this.injectStub(qx.io.request.Xhr.prototype, "_createTransport", this.deepStub(qx.io.request.Xhr.prototype._createTransport()));
        this.setUpRequest();
      },
      setUpFakeXhr: function setUpFakeXhr() {
        // Not fake transport
        this.getSandbox().restore();
        this.useFakeXMLHttpRequest();
        this.setUpRequest();
      },
      /**
       * Sets up the fake server and instructs it to send the given response
       * @param {String} response Optional server response
       */
      setUpFakeServer: function setUpFakeServer(response) {
        // Not fake transport
        this.getSandbox().restore();
        this.useFakeServer();
        this.setUpRequest();
        if (response) {
          this.setServerResponse(response);
        }
        this.getServer().autoRespond = true;
      },
      /**
       * Set the fake server's response
       * @param {{String|Object} } response Server response. Will be stringified to a JSON string if not a string
       */
      setServerResponse: function setServerResponse(response) {
        if (typeof response != "string") {
          response = JSON.stringify(response);
        }
        this.getServer().respondWith("POST", /.*/, [200, {
          "Content-Type": "application/json; charset=utf-8"
        }, response]);
      },
      /**
       * Assert that the given exception is thrown on receiving the given result
       * @param {String} response
       * @param {Class|Number} exception If class, the exception class, which must
       * be a subclass of qx.io.exception.Exception. If number, the error number
       */
      assertExceptionThrown: function assertExceptionThrown(response, exception) {
        var _this = this;
        if (!(qx.lang.Type.isNumber(exception) || qx.Class.isSubClassOf(exception, qx.io.exception.Exception))) {
          throw new Error("Second argument must be a Number or a subclass of qx.io.exception.Exception");
        }
        this.setUpFakeServer(response);
        var message_out = new qx.io.jsonrpc.protocol.Request("foo", [1, 2, 3]);
        var client = new qx.io.jsonrpc.Client("http://jsonrpc");
        var errorCallback = this.spy(function (err) {
          //console.warn(err);
          if (qx.lang.Type.isNumber(exception)) {
            if (!(err instanceof qx.io.exception.Exception)) {
              throw err;
            }
            _this.assertEquals(exception, err.code, "Error code does not match.  Expected ".concat(exception, ", got ").concat(err.code, "."));
          } else {
            _this.assertInstance(err, exception, "Exception class does not match. Expected ".concat(exception.classname, ", got ").concat(err, "."));
          }
        });
        // check message promise
        message_out.getPromise()["catch"](errorCallback);
        // check event
        client.addListener("error", function (evt) {
          return errorCallback(evt.getData());
        });
        // check transport promise
        client.send(message_out)["catch"](errorCallback);
        this.wait(100, function () {
          // in case of a transport error, ...
          var n = qx.core.Environment.select("qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest", {
            "true": 1,
            // ... we are rejecting the request promise only, v8 default
            "false": 2 // ... both request promise and transport promise are rejected, v7 default
          });
          if (
          // the request promise will not be rejected because it already is rejected in this special case
          exception === qx.io.exception.Transport.DUPLICATE_ID ||
          // or the send promise will not be rejected because we have a server-side error, v7 default only
          exception === qx.io.exception.Protocol && !qx.core.Environment.get("qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest")) {
            _this.assertCallCount(errorCallback, n);
          } else {
            _this.assertCallCount(errorCallback, n + 1);
          }
        });
      },
      /**
       * Returns a transport which is not connected to a server: its `send()` is
       * a stub which the test configures, and responses are injected by firing
       * the transport's "message" event.
       * @return {qx.io.transport.Xhr}
       */
      createStubbedTransport: function createStubbedTransport() {
        var transport = new qx.io.transport.Xhr("http://test.local");
        this.stub(transport, "send");
        return transport;
      },
      /**
       * Returns an exception with which a stubbed transport can fail a request
       * @return {qx.io.exception.Transport}
       */
      createTransportException: function createTransportException() {
        return new qx.io.exception.Transport("Transport failed", qx.io.exception.Transport.FAILED);
      },
      /**
       * Makes the given stubbed transport accept a message and fail it only after
       * a delay, i.e. while the request is still in flight
       * @param {qx.io.transport.Xhr} transport
       */
      failTransportAfterDelay: function failTransportAfterDelay(transport) {
        var _this2 = this;
        transport.send.callsFake(function () {
          return new Promise(function (resolve, reject) {
            return qx.event.Timer.once(function () {
              return reject(_this2.createTransportException());
            }, _this2, 50);
          });
        });
      },
      /**
       * The value of "qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest"
       * which `tearDown()` has to restore, or null if it was not changed
       */
      __P_254_0: null,
      /**
       * Switches on "qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest",
       * which is the behavior of v8. The old value is restored in `tearDown()`.
       */
      enableForwardTransportPromiseRejection: function enableForwardTransportPromiseRejection() {
        this.setForwardTransportPromiseRejection(true);
      },
      /**
       * Switches "qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest" to the
       * given value, i.e. to the behavior of v8 (`true`) or of v7 (`false`), so
       * that a test does not depend on which of them the build defaults to. Does
       * nothing if the value is already the requested one; the old value is
       * restored in `tearDown()`.
       * @param {Boolean} value
       */
      setForwardTransportPromiseRejection: function setForwardTransportPromiseRejection(value) {
        var current = qx.core.Environment.get("qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest");
        if (current === value) {
          return;
        }
        if (qx.core.Environment.get("qx.environment.allowRuntimeMutations") === false) {
          this.skip("Runtime mutations are disabled, cannot switch the forwarding behavior.");
        }
        this.__P_254_0 = current;
        qx.core.Environment.set("qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest", value);
      },
      tearDown: function tearDown() {
        if (this.__P_254_0 !== null) {
          qx.core.Environment.set("qx.io.jsonrpc.forwardTransportPromiseRejectionToRequest", this.__P_254_0);
          this.__P_254_0 = null;
        }
        this.getSandbox().restore();
        this.req.dispose();
      },
      resetId: function resetId() {
        qx.io.jsonrpc.protocol.Request.resetId();
      },
      //
      // Auth, should be moved into qx.test.io.request.Xhr
      //
      "test: Bearer authentication": function test_Bearer_authentication() {
        this.setUpFakeTransport();
        var transport = this.transport,
          auth,
          call,
          key,
          credentials;
        auth = new qx.io.request.authentication.Bearer("TOKEN");
        this.req.setAuthentication(auth);
        this.req.send();
        call = transport.setRequestHeader.getCall(1);
        key = "Authorization";
        credentials = /Bearer\s(.*)/.exec(call.args[1])[1];
        this.assertEquals(key, call.args[0]);
        this.assertEquals("TOKEN", credentials);
      },
      //
      // JSON-RPC
      //
      "test: throw on invalid response id": function test_throw_on_invalid_response_id() {
        this.resetId();
        var response = qx.lang.Json.stringify({
          jsonrpc: "2.0",
          result: 19,
          id: 2
        });
        this.assertExceptionThrown(response, qx.io.exception.Transport.UNKNOWN_ID);
      },
      "test: throw on duplicate response id": function test_throw_on_duplicate_response_id() {
        this.resetId();
        var response = qx.lang.Json.stringify([{
          jsonrpc: "2.0",
          result: 19,
          id: 1
        }, {
          jsonrpc: "2.0",
          result: 19,
          id: 1
        }]);
        this.assertExceptionThrown(response, qx.io.exception.Transport.DUPLICATE_ID);
      },
      "test: call jsonrpc method and receive response with single result": function test_call_jsonrpc_method_and_receive_response_with_single_result() {
        var _this3 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var message_out, result, message_in, client, value;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                _this3.resetId();
                message_out = new qx.io.jsonrpc.protocol.Request("foo", ["bar"]);
                result = "Hello World!";
                message_in = new qx.io.jsonrpc.protocol.Result(message_out.getId(), result);
                _this3.setUpFakeServer(message_in.toString());
                client = new qx.io.jsonrpc.Client("http://jsonrpc");
                _context.n = 1;
                return client.send(message_out);
              case 1:
                _context.n = 2;
                return message_out.getPromise();
              case 2:
                value = _context.v;
                _this3.assertEquals(result, value);
              case 3:
                return _context.a(2);
            }
          }, _callee);
        }))();
      },
      "test: call jsonrpc method and receive batched response": function test_call_jsonrpc_method_and_receive_batched_response() {
        var _this4 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
          var message_out, result, response, client, value;
          return _regenerator().w(function (_context2) {
            while (1) switch (_context2.n) {
              case 0:
                _this4.resetId();
                message_out = new qx.io.jsonrpc.protocol.Request("foo", ["bar"]);
                result = "Hello World!";
                response = new qx.io.jsonrpc.protocol.Batch().add(new qx.io.jsonrpc.protocol.Result(message_out.getId(), result)).addRequest("foo", ["bar"]).addNotification("logout").toString();
                _this4.setUpFakeServer(response);
                client = new qx.io.jsonrpc.Client("http://jsonrpc");
                _context2.n = 1;
                return client.send(message_out);
              case 1:
                _context2.n = 2;
                return message_out.getPromise();
              case 2:
                value = _context2.v;
                _this4.assertEquals(result, value);
              case 3:
                return _context2.a(2);
            }
          }, _callee2);
        }))();
      },
      "test: call jsonrpc method and expect error on invalid reponse ": function test_call_jsonrpc_method_and_expect_error_on_invalid_reponse_() {
        this.assertExceptionThrown("helloworld!", qx.io.exception.Transport.INVALID_JSON);
      },
      "test: call jsonrpc method and expect error on invalid reponse - missing result": function test_call_jsonrpc_method_and_expect_error_on_invalid_reponse__missing_result() {
        this.assertExceptionThrown("null", qx.io.exception.Transport.NO_DATA);
      },
      "test: call jsonrpc method and expect error response": function test_call_jsonrpc_method_and_expect_error_response() {
        this.resetId();
        var response = qx.lang.Json.stringify({
          jsonrpc: "2.0",
          error: {
            code: -32600,
            message: "Division by zero!"
          },
          id: 1
        });
        this.assertExceptionThrown(response, qx.io.exception.Protocol);
      },
      "test: send batched requests": function test_send_batched_requests() {
        var _this5 = this;
        this.resetId();
        var response = qx.lang.Json.stringify([{
          jsonrpc: "2.0",
          result: 7,
          id: 1
        }, {
          jsonrpc: "2.0",
          result: "foo",
          id: 2
        }, {
          jsonrpc: "2.0",
          error: {
            code: -32600,
            message: "Invalid Request"
          },
          id: 3
        }, {
          jsonrpc: "2.0",
          error: {
            code: -32601,
            message: "Method not found"
          },
          id: 4
        }, {
          jsonrpc: "2.0",
          result: ["hello", 5],
          id: 5
        }]);
        this.setUpFakeServer(response);
        var client = new qx.io.jsonrpc.Client("http://jsonrpc");
        var spies = [];
        var batch = new qx.io.jsonrpc.protocol.Batch();
        for (var i = 1; i < 6; i++) {
          spies[i] = {
            result: this.spy(),
            error: this.spy()
          };
          var request = new qx.io.jsonrpc.protocol.Request("someMethod", []);
          request.getPromise().then(spies[i].result)["catch"](spies[i].error);
          batch.add(request);
        }
        client.sendBatch(batch)["catch"](function (err) {
          _this5.assertInstance(err, qx.io.exception.Protocol);
        });
        this.wait(100, function () {
          this.assertCalledWith(spies[1].result, 7);
          this.assertCalledWith(spies[2].result, "foo");
          this.assertCalled(spies[3].error);
          this.assertCalled(spies[4].error);
          this.assertCalledWith(spies[5].result, ["hello", 5]);
        }, this);
      },
      "test: receive jsonrpc requests from server": function test_receive_jsonrpc_requests_from_server() {
        var _this6 = this;
        this.resetId();
        var response = [{
          jsonrpc: "2.0",
          method: "clientMethod",
          params: ["foo", "bar"],
          id: 1
        }, {
          jsonrpc: "2.0",
          method: "clientNotification",
          params: []
        }];
        this.setUpFakeServer(qx.lang.Json.stringify(response));
        var client = new qx.io.jsonrpc.Client("http://jsonrpc");
        var spy = this.spy();
        client.addListener("incomingRequest", function (evt) {
          var message = evt.getData().toObject();
          _this6.assertDeepEquals(response.shift(), message);
          spy(message);
        });
        client.sendNotification("ping");
        this.wait(100, function () {
          return _this6.assertCalledTwice(spy);
        });
      },
      /**
       * Issue #10739
       */
      testIssue10739: function testIssue10739() {
        var _this7 = this;
        this.resetId();
        this.setUpFakeServer();
        var successCallback = this.spy(function (result) {
          return _this7.debug("Server response is \"".concat(result, "\""));
        });
        var errorCallback = this.spy(function (error) {
          return console.error(error.message);
        });
        var client = new qx.io.jsonrpc.Client("http://test.local");
        var auth = new qx.io.request.authentication.Bearer("TOKEN");
        client.getTransport().getTransportImpl().setAuthentication(auth);
        this.setServerResponse({
          jsonrpc: "2.0",
          error: {
            code: 8,
            message: "stale or uninitialized auth token/rune"
          },
          id: 1
        });
        var sendRequest = this.spy(function () {
          _this7.debug("sendRequest() was called");
          client.sendRequest("service.method", ["foo"]).then(successCallback)["catch"](function (err) {
            if (err.code == 8) {
              _this7.debug("Received expected error message.");
              _this7.setServerResponse({
                jsonrpc: "2.0",
                result: "OK",
                id: 2
              });
              sendRequest(); // second request
            } else {
              errorCallback(err);
            }
          });
        });
        sendRequest();
        this.wait(250, function () {
          this.assertCalledTwice(sendRequest);
          this.assertCalledOnce(successCallback);
          this.assertNotCalled(errorCallback);
        }, this);
      },
      /**
       * Issue #10889
       */
      "test: dispose removes the listener on the transport": function test_dispose_removes_the_listener_on_the_transport() {
        var transport = new qx.io.transport.Xhr("http://test.local");
        var client = new qx.io.jsonrpc.Client(transport);
        this.assertTrue(transport.hasListener("message"), "Client should listen for messages on its transport.");
        client.dispose();
        this.assertFalse(transport.hasListener("message"), "A disposed client must not be left reachable through its transport.");
        transport.dispose();
      },
      /**
       * Issue #10889
       */
      "test: a request which fails at the transport is released": function test_a_request_which_fails_at_the_transport_is_released() {
        var _this8 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
          var transport, client, request, response, exception, _t;
          return _regenerator().w(function (_context3) {
            while (1) switch (_context3.p = _context3.n) {
              case 0:
                _this8.resetId();
                transport = _this8.createStubbedTransport();
                transport.send.callsFake(function () {
                  return Promise.reject(_this8.createTransportException());
                });
                client = new qx.io.jsonrpc.Client(transport);
                request = new qx.io.jsonrpc.protocol.Request("foo", ["bar"]);
                _context3.p = 1;
                _context3.n = 2;
                return client.send(request);
              case 2:
                throw new Error("send() should have been rejected.");
              case 3:
                _context3.p = 3;
                _t = _context3.v;
                _this8.assertInstance(_t, qx.io.exception.Transport);
              case 4:
                // the failed request must no longer be pending, so a late response
                // carrying its id is reported as a duplicate instead of resolving it
                response = new qx.io.jsonrpc.protocol.Result(request.getId(), "too late");
                try {
                  transport.fireDataEvent("message", response.toString());
                } catch (e) {
                  exception = e;
                }
                _this8.assertInstance(exception, qx.io.exception.Transport, "A response to a request which already failed should be rejected.");
                _this8.assertEquals(qx.io.exception.Transport.DUPLICATE_ID, exception.code, "The failed request should have been marked as handled.");
                client.dispose();
                transport.dispose();
              case 5:
                return _context3.a(2);
            }
          }, _callee3, null, [[1, 3]]);
        }))();
      },
      /**
       * Issue #10890
       */
      "test: every request which fails at the transport is rejected": function test_every_request_which_fails_at_the_transport_is_rejected() {
        var _this9 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
          var transport, client, promises, i, promise;
          return _regenerator().w(function (_context4) {
            while (1) switch (_context4.n) {
              case 0:
                _this9.resetId();
                _this9.enableForwardTransportPromiseRejection();
                transport = _this9.createStubbedTransport();
                transport.send.callsFake(function () {
                  return Promise.reject(_this9.createTransportException());
                });
                client = new qx.io.jsonrpc.Client(transport);
                promises = [];
                i = 1;
              case 1:
                if (!(i <= 3)) {
                  _context4.n = 3;
                  break;
                }
                promise = client.sendRequest("foo", [i]);
                _this9.observePromise(promise);
                promises.push(promise);
                // let each failure be handled before the next request is sent
                _context4.n = 2;
                return new Promise(function (resolve) {
                  return qx.event.Timer.once(resolve, null, 20);
                });
              case 2:
                i++;
                _context4.n = 1;
                break;
              case 3:
                _this9.wait(300, function () {
                  promises.forEach(function (promise, index) {
                    return _this9.assertPromiseRejected(promise, "The promise of failed request ".concat(index + 1, " should be rejected."));
                  });
                  client.dispose();
                  transport.dispose();
                });
              case 4:
                return _context4.a(2);
            }
          }, _callee4);
        }))();
      },
      /**
       * Issue #10890
       */
      "test: a transport failure does not reject other pending requests": function test_a_transport_failure_does_not_reject_other_pending_requests() {
        var _this0 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
          var transport, client, pending, failing, response;
          return _regenerator().w(function (_context5) {
            while (1) switch (_context5.n) {
              case 0:
                _this0.resetId();
                _this0.enableForwardTransportPromiseRejection();
                transport = _this0.createStubbedTransport();
                client = new qx.io.jsonrpc.Client(transport); // this request is sent out fine and is waiting for its response
                transport.send.returns(qx.Promise.resolve());
                pending = new qx.io.jsonrpc.protocol.Request("foo", ["bar"]);
                _context5.n = 1;
                return client.send(pending);
              case 1:
                _this0.observePromise(pending.getPromise());

                // this one fails at the transport
                transport.send.callsFake(function () {
                  return Promise.reject(_this0.createTransportException());
                });
                failing = new qx.io.jsonrpc.protocol.Request("foo", ["baz"]);
                _context5.n = 2;
                return client.send(failing);
              case 2:
                _this0.observePromise(failing.getPromise());

                // the response to the first request only arrives after that failure
                response = new qx.io.jsonrpc.protocol.Result(pending.getId(), "Hello World!");
                qx.event.Timer.once(function () {
                  return transport.fireDataEvent("message", response.toString());
                }, _this0, 50);
                _this0.wait(300, function () {
                  _this0.assertPromiseRejected(failing.getPromise(), "The promise of the failed request should be rejected.");
                  _this0.assertPromiseFulfilled(pending.getPromise(), "A transport failure must not reject a request which is still in flight.");
                  client.dispose();
                  transport.dispose();
                });
              case 3:
                return _context5.a(2);
            }
          }, _callee5);
        }))();
      },
      /**
       * Issue #10890
       */
      "test: a transport failure after dispose does not re-settle the request": function test_a_transport_failure_after_dispose_does_not_reSettle_the_request() {
        var _this1 = this;
        this.resetId();
        this.enableForwardTransportPromiseRejection();
        var transport = this.createStubbedTransport();
        this.failTransportAfterDelay(transport);
        var client = new qx.io.jsonrpc.Client(transport);
        var request = new qx.io.jsonrpc.protocol.Request("foo", ["bar"]);
        var rejectedWith;
        request.getPromise()["catch"](function (error) {
          return rejectedWith = error;
        });
        var settle = this.spy(request, "handleTransportException");
        client.send(request);

        // the client is gone before the transport fails, as it is when the user
        // navigates away from a page with a request in flight
        client.dispose();
        this.wait(300, function () {
          // the dispose cancelled it first, and a promise settles only once, so
          // the later failure must not reject it again - that throws inside the
          // rejection handler and escapes as an unhandled rejection
          _this1.assertCalledOnce(settle);
          _this1.assertInstance(rejectedWith, qx.io.exception.Cancel, "A request in flight when its client was disposed must be settled.");
          transport.dispose();
        });
      },
      /**
       * Issue #10889
       */
      "test: a request in flight when the client is disposed is settled": function test_a_request_in_flight_when_the_client_is_disposed_is_settled() {
        var _this10 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
          var transport, client, pending, timeout, outcome, _t2;
          return _regenerator().w(function (_context6) {
            while (1) switch (_context6.p = _context6.n) {
              case 0:
                _this10.resetId();
                transport = _this10.createStubbedTransport(); // the transport accepts the message and the endpoint never answers it
                transport.send.callsFake(function () {
                  return Promise.resolve();
                });
                client = new qx.io.jsonrpc.Client(transport);
                pending = client.sendRequest("foo", ["bar"]);
                client.dispose();
                timeout = new qx.Promise(function (resolve) {
                  return window.setTimeout(function () {
                    return resolve("NEVER SETTLED");
                  }, 500);
                });
                _context6.p = 1;
                _context6.n = 2;
                return qx.Promise.race([pending, timeout]);
              case 2:
                outcome = _context6.v;
                _context6.n = 4;
                break;
              case 3:
                _context6.p = 3;
                _t2 = _context6.v;
                outcome = _t2;
              case 4:
                _this10.assertInstance(outcome, qx.io.exception.Cancel, "A request left in flight by a disposed client must be cancelled.");
                transport.dispose();
              case 5:
                return _context6.a(2);
            }
          }, _callee6, null, [[1, 3]]);
        }))();
      },
      /**
       * Issue #10890
       */
      "test: a transport failure after dispose is reported to the caller": function test_a_transport_failure_after_dispose_is_reported_to_the_caller() {
        var _this11 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
          var transport, client, request, sent, exception, _t3;
          return _regenerator().w(function (_context7) {
            while (1) switch (_context7.p = _context7.n) {
              case 0:
                _this11.resetId();
                // v7 behavior: the transport error is reported by send()'s promise
                _this11.setForwardTransportPromiseRejection(false);
                transport = _this11.createStubbedTransport();
                _this11.failTransportAfterDelay(transport);
                client = new qx.io.jsonrpc.Client(transport);
                request = new qx.io.jsonrpc.protocol.Request("foo", ["bar"]);
                sent = client.send(request);
                client.dispose();
                _context7.p = 1;
                _context7.n = 2;
                return sent;
              case 2:
                _context7.n = 4;
                break;
              case 3:
                _context7.p = 3;
                _t3 = _context7.v;
                exception = _t3;
              case 4:
                _this11.assertInstance(exception, qx.io.exception.Transport, "The caller must see the transport error, not a failure of the disposed client.");
                transport.dispose();
              case 5:
                return _context7.a(2);
            }
          }, _callee7, null, [[1, 3]]);
        }))();
      }
    }
  });
  qx.test.io.jsonrpc.Client.$$dbClassInfo = $$dbClassInfo;
})();
