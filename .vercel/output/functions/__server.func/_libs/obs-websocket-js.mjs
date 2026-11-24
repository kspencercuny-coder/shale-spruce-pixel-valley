import { o as __toESM, r as __exportAll } from "../_runtime.mjs";
import { t as require_src } from "./debug+[...].mjs";
import { t as import_eventemitter3 } from "./eventemitter3.mjs";
import { t as require_node } from "./isomorphic-ws.mjs";
import { n as require_sha256, t as require_enc_base64 } from "./crypto-js.mjs";
import { n as encode, t as decode } from "./msgpack__msgpack.mjs";
//#region node_modules/obs-websocket-js/dist/chunk-MVPOL3ZW.js
var import_src = /* @__PURE__ */ __toESM(require_src(), 1);
var import_node = /* @__PURE__ */ __toESM(require_node(), 1);
var import_sha256 = /* @__PURE__ */ __toESM(require_sha256(), 1);
var import_enc_base64 = /* @__PURE__ */ __toESM(require_enc_base64(), 1);
function authenticationHashing_default(salt, challenge, msg) {
	const hash = import_enc_base64.default.stringify((0, import_sha256.default)(msg + salt));
	return import_enc_base64.default.stringify((0, import_sha256.default)(hash + challenge));
}
var debug = (0, import_src.default)("obs-websocket-js");
var OBSWebSocketError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
	}
};
var BaseOBSWebSocket = class _BaseOBSWebSocket extends import_eventemitter3.default {
	static requestCounter = 1;
	static generateMessageId() {
		return String(_BaseOBSWebSocket.requestCounter++);
	}
	_identified = false;
	internalListeners = new import_eventemitter3.default();
	socket;
	get identified() {
		return this._identified;
	}
	/**
	* Connect to an obs-websocket server
	* @param url Websocket server to connect to (including ws:// or wss:// protocol)
	* @param password Password
	* @param identificationParams Data for Identify event
	* @returns Hello & Identified messages data (combined)
	*/
	async connect(url = "ws://127.0.0.1:4455", password, identificationParams = {}) {
		if (this.socket) await this.disconnect();
		try {
			const connectionClosedPromise = this.internalEventPromise("ConnectionClosed");
			const connectionErrorPromise = this.internalEventPromise("ConnectionError");
			return await Promise.race([(async () => {
				const hello = await this.createConnection(url);
				this.emit("Hello", hello);
				return this.identify(hello, password, identificationParams);
			})(), new Promise((resolve, reject) => {
				connectionErrorPromise.then((e) => {
					if (e.message) reject(e);
				});
				connectionClosedPromise.then((e) => {
					reject(e);
				});
			})]);
		} catch (error) {
			await this.disconnect();
			throw error;
		}
	}
	/**
	* Disconnect from obs-websocket server
	*/
	async disconnect() {
		if (!this.socket || this.socket.readyState === import_node.default.CLOSED) return;
		const connectionClosedPromise = this.internalEventPromise("ConnectionClosed");
		this.socket.close();
		await connectionClosedPromise;
	}
	/**
	* Update session parameters
	* @param data Reidentify data
	* @returns Identified message data
	*/
	async reidentify(data) {
		const identifiedPromise = this.internalEventPromise(`op:2`);
		await this.message(3, data);
		return identifiedPromise;
	}
	/**
	* Send a request to obs-websocket
	* @param requestType Request name
	* @param requestData Request data
	* @returns Request response
	*/
	async call(requestType, requestData) {
		const requestId = _BaseOBSWebSocket.generateMessageId();
		const responsePromise = this.internalEventPromise(`res:${requestId}`);
		await this.message(6, {
			requestId,
			requestType,
			requestData
		});
		const { requestStatus, responseData } = await responsePromise;
		if (!requestStatus.result) throw new OBSWebSocketError(requestStatus.code, requestStatus.comment);
		return responseData;
	}
	/**
	* Send a batch request to obs-websocket
	* @param requests Array of Request objects (type and data)
	* @param options A set of options for how the batch will be executed
	* @param options.executionType The mode of execution obs-websocket will run the batch in
	* @param options.haltOnFailure Whether obs-websocket should stop executing the batch if one request fails
	* @returns RequestBatch response
	*/
	async callBatch(requests, options = {}) {
		const requestId = _BaseOBSWebSocket.generateMessageId();
		const responsePromise = this.internalEventPromise(`res:${requestId}`);
		await this.message(8, {
			requestId,
			requests,
			...options
		});
		const { results } = await responsePromise;
		return results;
	}
	/**
	* Cleanup from socket disconnection
	*/
	cleanup() {
		if (!this.socket) return;
		this.socket.onopen = null;
		this.socket.onmessage = null;
		this.socket.onerror = null;
		this.socket.onclose = null;
		this.socket = void 0;
		this._identified = false;
		this.internalListeners.removeAllListeners();
	}
	/**
	* Create connection to specified obs-websocket server
	*
	* @private
	* @param url Websocket address
	* @returns Promise for hello data
	*/
	async createConnection(url) {
		var _a;
		const connectionOpenedPromise = this.internalEventPromise("ConnectionOpened");
		const helloPromise = this.internalEventPromise(`op:0`);
		this.socket = new import_node.default(url, this.protocol);
		this.socket.onopen = this.onOpen.bind(this);
		this.socket.onmessage = this.onMessage.bind(this);
		this.socket.onerror = this.onError.bind(this);
		this.socket.onclose = this.onClose.bind(this);
		await connectionOpenedPromise;
		const protocol = (_a = this.socket) == null ? void 0 : _a.protocol;
		if (!protocol) throw new OBSWebSocketError(-1, "Server sent no subprotocol");
		if (protocol !== this.protocol) throw new OBSWebSocketError(-1, "Server sent an invalid subprotocol");
		return helloPromise;
	}
	/**
	* Send identify message
	*
	* @private
	* @param hello Hello message data
	* @param password Password
	* @param identificationParams Identification params
	* @returns Hello & Identified messages data (combined)
	*/
	async identify({ authentication, rpcVersion, ...helloRest }, password, identificationParams = {}) {
		const data = {
			rpcVersion,
			...identificationParams
		};
		if (authentication && password) data.authentication = authenticationHashing_default(authentication.salt, authentication.challenge, password);
		const identifiedPromise = this.internalEventPromise(`op:2`);
		await this.message(1, data);
		const identified = await identifiedPromise;
		this._identified = true;
		this.emit("Identified", identified);
		return {
			rpcVersion,
			...helloRest,
			...identified
		};
	}
	/**
	* Send message to obs-websocket
	*
	* @private
	* @param op WebSocketOpCode
	* @param d Message data
	*/
	async message(op, d) {
		if (!this.socket) throw new Error("Not connected");
		if (!this.identified && op !== 1) throw new Error("Socket not identified");
		const encoded = await this.encodeMessage({
			op,
			d
		});
		this.socket.send(encoded);
	}
	/**
	* Create a promise to listen for an event on internal listener
	* (will be cleaned up on disconnect)
	*
	* @private
	* @param event Event to listen to
	* @returns Event data
	*/
	async internalEventPromise(event) {
		return new Promise((resolve) => {
			this.internalListeners.once(event, resolve);
		});
	}
	/**
	* Websocket open event listener
	*
	* @private
	* @param e Event
	*/
	onOpen(e) {
		debug("socket.open");
		this.emit("ConnectionOpened");
		this.internalListeners.emit("ConnectionOpened", e);
	}
	/**
	* Websocket message event listener
	*
	* @private
	* @param e Event
	*/
	async onMessage(e) {
		try {
			const { op, d } = await this.decodeMessage(e.data);
			debug("socket.message: %d %j", op, d);
			if (op === void 0 || d === void 0) return;
			switch (op) {
				case 5: {
					const { eventType, eventData } = d;
					this.emit(eventType, eventData);
					return;
				}
				case 7:
				case 9: {
					const { requestId } = d;
					this.internalListeners.emit(`res:${requestId}`, d);
					return;
				}
				default: this.internalListeners.emit(`op:${op}`, d);
			}
		} catch (error) {
			debug("error handling message: %o", error);
		}
	}
	/**
	* Websocket error event listener
	*
	* @private
	* @param e ErrorEvent
	*/
	onError(e) {
		debug("socket.error: %o", e);
		const error = new OBSWebSocketError(-1, e.message);
		this.emit("ConnectionError", error);
		this.internalListeners.emit("ConnectionError", error);
	}
	/**
	* Websocket close event listener
	*
	* @private
	* @param e Event
	*/
	onClose(e) {
		debug("socket.close: %s (%d)", e.reason, e.code);
		const error = new OBSWebSocketError(e.code, e.reason);
		this.emit("ConnectionClosed", error);
		this.internalListeners.emit("ConnectionClosed", error);
		this.cleanup();
	}
};
if (typeof exports !== "undefined") Object.defineProperty(exports, "__esModule", { value: true });
//#endregion
//#region node_modules/obs-websocket-js/dist/msgpack.js
var msgpack_exports = /* @__PURE__ */ __exportAll({ OBSWebSocket: () => OBSWebSocket });
var OBSWebSocket = class extends BaseOBSWebSocket {
	protocol = "obswebsocket.msgpack";
	async encodeMessage(data) {
		return encode(data);
	}
	async decodeMessage(data) {
		if (typeof Blob !== "undefined" && data instanceof Blob) data = await data.arrayBuffer();
		return decode(data);
	}
};
//#endregion
export { msgpack_exports as t };
