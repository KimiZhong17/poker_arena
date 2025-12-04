
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/mygolbal.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd9667atqdBHIb60A67blB9L', 'mygolbal');
// scripts/mygolbal.js

"use strict";

exports.__esModule = true;
exports["default"] = void 0;
var _socket_ctr = _interopRequireDefault(require("./data/socket_ctr.js"));
var _player = _interopRequireDefault(require("./data/player.js"));
var _event_lister = _interopRequireDefault(require("./util/event_lister.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
var myglobal = {} || myglobal;
myglobal.socket = (0, _socket_ctr["default"])();
myglobal.playerData = (0, _player["default"])();
myglobal.eventlister = (0, _event_lister["default"])({});
var _default = myglobal;
exports["default"] = _default;
module.exports = exports["default"];

cc._RF.pop();
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbXlnb2xiYWwuanMiXSwibmFtZXMiOlsiX3NvY2tldF9jdHIiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIl9wbGF5ZXIiLCJfZXZlbnRfbGlzdGVyIiwib2JqIiwiX19lc01vZHVsZSIsIm15Z2xvYmFsIiwic29ja2V0Iiwic29ja2V0Y3RyIiwicGxheWVyRGF0YSIsInBsYXllcmRhdGEiLCJldmVudGxpc3RlciIsIl9kZWZhdWx0IiwiZXhwb3J0cyIsIm1vZHVsZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLFdBQUEsR0FBQUMsc0JBQUEsQ0FBQUMsT0FBQTtBQUNBLElBQUFDLE9BQUEsR0FBQUYsc0JBQUEsQ0FBQUMsT0FBQTtBQUNBLElBQUFFLGFBQUEsR0FBQUgsc0JBQUEsQ0FBQUMsT0FBQTtBQUFnRCxTQUFBRCx1QkFBQUksR0FBQSxXQUFBQSxHQUFBLElBQUFBLEdBQUEsQ0FBQUMsVUFBQSxHQUFBRCxHQUFBLGdCQUFBQSxHQUFBO0FBRWhELElBQU1FLFFBQVEsR0FBRyxDQUFDLENBQUMsSUFBSUEsUUFBUTtBQUMvQkEsUUFBUSxDQUFDQyxNQUFNLEdBQUcsSUFBQUMsc0JBQVMsR0FBRTtBQUM3QkYsUUFBUSxDQUFDRyxVQUFVLEdBQUcsSUFBQUMsa0JBQVUsR0FBRTtBQUNsQ0osUUFBUSxDQUFDSyxXQUFXLEdBQUcsSUFBQUEsd0JBQVcsRUFBQyxDQUFDLENBQUMsQ0FBQztBQUFBLElBQUFDLFFBQUEsR0FDdkJOLFFBQVE7QUFBQU8sT0FBQSxjQUFBRCxRQUFBO0FBQUFFLE1BQUEsQ0FBQUQsT0FBQSxHQUFBQSxPQUFBIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgc29ja2V0Y3RyIGZyb20gXCIuL2RhdGEvc29ja2V0X2N0ci5qc1wiXHJcbmltcG9ydCBwbGF5ZXJkYXRhIGZyb20gXCIuL2RhdGEvcGxheWVyLmpzXCJcclxuaW1wb3J0IGV2ZW50bGlzdGVyIGZyb20gXCIuL3V0aWwvZXZlbnRfbGlzdGVyLmpzXCJcclxuXHJcbmNvbnN0IG15Z2xvYmFsID0ge30gfHwgbXlnbG9iYWxcclxubXlnbG9iYWwuc29ja2V0ID0gc29ja2V0Y3RyKClcclxubXlnbG9iYWwucGxheWVyRGF0YSA9IHBsYXllcmRhdGEoKVxyXG5teWdsb2JhbC5ldmVudGxpc3RlciA9IGV2ZW50bGlzdGVyKHt9KVxyXG5leHBvcnQgZGVmYXVsdCBteWdsb2JhbFxyXG4iXX0=