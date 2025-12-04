
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/loginscene/loginScene.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b05a68gSOpBWr8ddvT03Jpj', 'loginScene');
// scripts/loginscene/loginScene.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    wait_node: cc.Node
  },
  // LIFE-CYCLE CALLBACKS:
  onLoad: function onLoad() {
    //console.log("qian_state.qian:"+ qian_state.qian)
    if (isopen_sound) {
      cc.audioEngine.play(cc.url.raw("resources/sound/login_bg.ogg"), true);
    }
    _mygolbal["default"].socket.initSocket();
  },
  start: function start() {},
  onButtonCilck: function onButtonCilck(event, customData) {
    switch (customData) {
      case "wx_login":
        console.log("wx_login request");

        //this.wait_node.active = true

        _mygolbal["default"].socket.request_wxLogin({
          uniqueID: _mygolbal["default"].playerData.uniqueID,
          accountID: _mygolbal["default"].playerData.accountID,
          nickName: _mygolbal["default"].playerData.nickName,
          avatarUrl: _mygolbal["default"].playerData.avatarUrl
        }, function (err, result) {
          //请求返回
          //先隐藏等待UI
          //this.wait_node.active = false
          if (err != 0) {
            console.log("err:" + err);
            return;
          }
          console.log("login sucess" + JSON.stringify(result));
          _mygolbal["default"].playerData.gobal_count = result.goldcount;
          cc.director.loadScene("hallScene");
        }.bind(this));
        break;
      default:
        break;
    }
  } // update (dt) {},
});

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbG9naW5zY2VuZVxcbG9naW5TY2VuZS5qcyJdLCJuYW1lcyI6WyJfbXlnb2xiYWwiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIm9iaiIsIl9fZXNNb2R1bGUiLCJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsIndhaXRfbm9kZSIsIk5vZGUiLCJvbkxvYWQiLCJpc29wZW5fc291bmQiLCJhdWRpb0VuZ2luZSIsInBsYXkiLCJ1cmwiLCJyYXciLCJteWdsb2JhbCIsInNvY2tldCIsImluaXRTb2NrZXQiLCJzdGFydCIsIm9uQnV0dG9uQ2lsY2siLCJldmVudCIsImN1c3RvbURhdGEiLCJjb25zb2xlIiwibG9nIiwicmVxdWVzdF93eExvZ2luIiwidW5pcXVlSUQiLCJwbGF5ZXJEYXRhIiwiYWNjb3VudElEIiwibmlja05hbWUiLCJhdmF0YXJVcmwiLCJlcnIiLCJyZXN1bHQiLCJKU09OIiwic3RyaW5naWZ5IiwiZ29iYWxfY291bnQiLCJnb2xkY291bnQiLCJkaXJlY3RvciIsImxvYWRTY2VuZSIsImJpbmQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsU0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQXFDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsZ0JBQUFBLEdBQUE7QUFDckNFLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDVEMsU0FBUyxFQUFDSixFQUFFLENBQUNLO0VBQ2hCLENBQUM7RUFFRDtFQUVBQyxNQUFNLFdBQUFBLE9BQUEsRUFBSTtJQUNOO0lBQ0EsSUFBR0MsWUFBWSxFQUFDO01BQ1pQLEVBQUUsQ0FBQ1EsV0FBVyxDQUFDQyxJQUFJLENBQUNULEVBQUUsQ0FBQ1UsR0FBRyxDQUFDQyxHQUFHLENBQUMsOEJBQThCLENBQUMsRUFBQyxJQUFJLENBQUM7SUFDdkU7SUFFQUMsb0JBQVEsQ0FBQ0MsTUFBTSxDQUFDQyxVQUFVLEVBQUU7RUFDakMsQ0FBQztFQUVEQyxLQUFLLFdBQUFBLE1BQUEsRUFBSSxDQUNULENBQUM7RUFFREMsYUFBYSxXQUFBQSxjQUFDQyxLQUFLLEVBQUNDLFVBQVUsRUFBQztJQUMzQixRQUFPQSxVQUFVO01BQ2IsS0FBSyxVQUFVO1FBQ1hDLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGtCQUFrQixDQUFDOztRQUUvQjs7UUFFQVIsb0JBQVEsQ0FBQ0MsTUFBTSxDQUFDUSxlQUFlLENBQUM7VUFDNUJDLFFBQVEsRUFBQ1Ysb0JBQVEsQ0FBQ1csVUFBVSxDQUFDRCxRQUFRO1VBQ3JDRSxTQUFTLEVBQUNaLG9CQUFRLENBQUNXLFVBQVUsQ0FBQ0MsU0FBUztVQUN2Q0MsUUFBUSxFQUFDYixvQkFBUSxDQUFDVyxVQUFVLENBQUNFLFFBQVE7VUFDckNDLFNBQVMsRUFBQ2Qsb0JBQVEsQ0FBQ1csVUFBVSxDQUFDRztRQUNsQyxDQUFDLEVBQUMsVUFBU0MsR0FBRyxFQUFDQyxNQUFNLEVBQUM7VUFDbEI7VUFDQTtVQUNBO1VBQ0EsSUFBR0QsR0FBRyxJQUFFLENBQUMsRUFBQztZQUNQUixPQUFPLENBQUNDLEdBQUcsQ0FBQyxNQUFNLEdBQUNPLEdBQUcsQ0FBQztZQUN2QjtVQUNIO1VBRUFSLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGNBQWMsR0FBR1MsSUFBSSxDQUFDQyxTQUFTLENBQUNGLE1BQU0sQ0FBQyxDQUFDO1VBQ3BEaEIsb0JBQVEsQ0FBQ1csVUFBVSxDQUFDUSxXQUFXLEdBQUdILE1BQU0sQ0FBQ0ksU0FBUztVQUNsRGhDLEVBQUUsQ0FBQ2lDLFFBQVEsQ0FBQ0MsU0FBUyxDQUFDLFdBQVcsQ0FBQztRQUN0QyxDQUFDLENBQUNDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUNiO01BQ0o7UUFDSTtJQUFLO0VBRWpCLENBQUMsQ0FDRDtBQUdKLENBQUMsQ0FBQyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG15Z2xvYmFsIGZyb20gXCIuLi9teWdvbGJhbC5qc1wiXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICB3YWl0X25vZGU6Y2MuTm9kZSxcclxuICAgIH0sXHJcblxyXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XHJcblxyXG4gICAgb25Mb2FkICgpIHtcclxuICAgICAgICAvL2NvbnNvbGUubG9nKFwicWlhbl9zdGF0ZS5xaWFuOlwiKyBxaWFuX3N0YXRlLnFpYW4pXHJcbiAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheShjYy51cmwucmF3KFwicmVzb3VyY2VzL3NvdW5kL2xvZ2luX2JnLm9nZ1wiKSx0cnVlKSBcclxuICAgICAgICAgfVxyXG4gICAgICAgICAgIFxyXG4gICAgICAgICBteWdsb2JhbC5zb2NrZXQuaW5pdFNvY2tldCgpXHJcbiAgICB9LFxyXG4gICAgXHJcbiAgICBzdGFydCAoKSB7XHJcbiAgICB9LFxyXG4gICAgXHJcbiAgICBvbkJ1dHRvbkNpbGNrKGV2ZW50LGN1c3RvbURhdGEpe1xyXG4gICAgICAgIHN3aXRjaChjdXN0b21EYXRhKXtcclxuICAgICAgICAgICAgY2FzZSBcInd4X2xvZ2luXCI6XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInd4X2xvZ2luIHJlcXVlc3RcIilcclxuICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgLy90aGlzLndhaXRfbm9kZS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgICAgICBcclxuICAgICAgICAgICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0X3d4TG9naW4oe1xyXG4gICAgICAgICAgICAgICAgICAgIHVuaXF1ZUlEOm15Z2xvYmFsLnBsYXllckRhdGEudW5pcXVlSUQsXHJcbiAgICAgICAgICAgICAgICAgICAgYWNjb3VudElEOm15Z2xvYmFsLnBsYXllckRhdGEuYWNjb3VudElELFxyXG4gICAgICAgICAgICAgICAgICAgIG5pY2tOYW1lOm15Z2xvYmFsLnBsYXllckRhdGEubmlja05hbWUsXHJcbiAgICAgICAgICAgICAgICAgICAgYXZhdGFyVXJsOm15Z2xvYmFsLnBsYXllckRhdGEuYXZhdGFyVXJsLFxyXG4gICAgICAgICAgICAgICAgfSxmdW5jdGlvbihlcnIscmVzdWx0KXtcclxuICAgICAgICAgICAgICAgICAgICAvL+ivt+axgui/lOWbnlxyXG4gICAgICAgICAgICAgICAgICAgIC8v5YWI6ZqQ6JeP562J5b6FVUlcclxuICAgICAgICAgICAgICAgICAgICAvL3RoaXMud2FpdF9ub2RlLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICAgICAgaWYoZXJyIT0wKXtcclxuICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImVycjpcIitlcnIpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuICAgICBcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwibG9naW4gc3VjZXNzXCIgKyBKU09OLnN0cmluZ2lmeShyZXN1bHQpKVxyXG4gICAgICAgICAgICAgICAgICAgIG15Z2xvYmFsLnBsYXllckRhdGEuZ29iYWxfY291bnQgPSByZXN1bHQuZ29sZGNvdW50XHJcbiAgICAgICAgICAgICAgICAgICAgY2MuZGlyZWN0b3IubG9hZFNjZW5lKFwiaGFsbFNjZW5lXCIpXHJcbiAgICAgICAgICAgICAgICB9LmJpbmQodGhpcykpXHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBkZWZhdWx0OlxyXG4gICAgICAgICAgICAgICAgYnJlYWtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICAvLyB1cGRhdGUgKGR0KSB7fSxcclxuXHJcblxyXG59KTtcclxuIl19