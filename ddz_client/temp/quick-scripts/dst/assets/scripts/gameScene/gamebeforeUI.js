
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/gameScene/gamebeforeUI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '34b69bK3SJBFbE0zzOU1X9M', 'gamebeforeUI');
// scripts/gameScene/gamebeforeUI.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    btn_ready: cc.Node,
    btn_gamestart: cc.Node
  },
  // LIFE-CYCLE CALLBACKS:
  onLoad: function onLoad() {
    this.btn_gamestart.active = false;
    this.btn_ready.active = false;

    //监听本地的发送的消息
    this.node.on("init", function () {
      console.log("game beforeui init");
      console.log("myglobal.playerData.housemanageid" + _mygolbal["default"].playerData.housemanageid);
      console.log("myglobal.playerData.accountID" + _mygolbal["default"].playerData.accountID);
      if (_mygolbal["default"].playerData.housemanageid == _mygolbal["default"].playerData.accountID) {
        //自己就是房主
        this.btn_gamestart.active = true;
        this.btn_ready.active = false;
      } else {
        this.btn_gamestart.active = false;
        this.btn_ready.active = true;
      }
    }.bind(this));

    //监听服务器发送来的消息
    // myglobal.socket.onGameStart(function(){
    //     console.log("gamebrforeUI onGameStart revice")
    //     this.node.active = false
    // }.bind(this))

    _mygolbal["default"].socket.onChangeHouseManage(function (data) {
      console.log("gamebrforeUI onChangeHouseManage revice" + JSON.stringify(data));
      _mygolbal["default"].playerData.housemanageid = data;
      if (_mygolbal["default"].playerData.housemanageid == _mygolbal["default"].playerData.accountID) {
        //自己就是房主
        this.btn_gamestart.active = true;
        this.btn_ready.active = false;
      } else {
        this.btn_gamestart.active = false;
        this.btn_ready.active = true;
      }
    }.bind(this));
  },
  start: function start() {},
  // update (dt) {},
  onButtonClick: function onButtonClick(event, customData) {
    switch (customData) {
      case "btn_ready":
        console.log("btn_ready");
        _mygolbal["default"].socket.requestReady();
        break;
      case "btn_start":
        // if(isopen_sound){
        //    cc.audioEngine.play(cc.url.raw("resources/sound/start_a.ogg")) 
        //  }
        console.log("btn_start");
        _mygolbal["default"].socket.requestStart(function (err, data) {
          if (err != 0) {
            console.log("requestStart err" + err);
          } else {
            console.log("requestStart data" + JSON.stringify(data));
          }
        });
        break;
      default:
        break;
    }
  }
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVNjZW5lXFxnYW1lYmVmb3JlVUkuanMiXSwibmFtZXMiOlsiX215Z29sYmFsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJidG5fcmVhZHkiLCJOb2RlIiwiYnRuX2dhbWVzdGFydCIsIm9uTG9hZCIsImFjdGl2ZSIsIm5vZGUiLCJvbiIsImNvbnNvbGUiLCJsb2ciLCJteWdsb2JhbCIsInBsYXllckRhdGEiLCJob3VzZW1hbmFnZWlkIiwiYWNjb3VudElEIiwiYmluZCIsInNvY2tldCIsIm9uQ2hhbmdlSG91c2VNYW5hZ2UiLCJkYXRhIiwiSlNPTiIsInN0cmluZ2lmeSIsInN0YXJ0Iiwib25CdXR0b25DbGljayIsImV2ZW50IiwiY3VzdG9tRGF0YSIsInJlcXVlc3RSZWFkeSIsInJlcXVlc3RTdGFydCIsImVyciJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxTQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFBd0MsU0FBQUQsdUJBQUFFLEdBQUEsV0FBQUEsR0FBQSxJQUFBQSxHQUFBLENBQUFDLFVBQUEsR0FBQUQsR0FBQSxnQkFBQUEsR0FBQTtBQUV4Q0UsRUFBRSxDQUFDQyxLQUFLLENBQUM7RUFDTCxXQUFTRCxFQUFFLENBQUNFLFNBQVM7RUFFckJDLFVBQVUsRUFBRTtJQUNSQyxTQUFTLEVBQUNKLEVBQUUsQ0FBQ0ssSUFBSTtJQUNqQkMsYUFBYSxFQUFDTixFQUFFLENBQUNLO0VBQ3JCLENBQUM7RUFFRDtFQUVBRSxNQUFNLFdBQUFBLE9BQUEsRUFBSTtJQUVOLElBQUksQ0FBQ0QsYUFBYSxDQUFDRSxNQUFNLEdBQUcsS0FBSztJQUNqQyxJQUFJLENBQUNKLFNBQVMsQ0FBQ0ksTUFBTSxHQUFHLEtBQUs7O0lBRTdCO0lBQ0EsSUFBSSxDQUFDQyxJQUFJLENBQUNDLEVBQUUsQ0FBQyxNQUFNLEVBQUMsWUFBVTtNQUMxQkMsT0FBTyxDQUFDQyxHQUFHLENBQUMsb0JBQW9CLENBQUM7TUFDakNELE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLG1DQUFtQyxHQUFDQyxvQkFBUSxDQUFDQyxVQUFVLENBQUNDLGFBQWEsQ0FBQztNQUNsRkosT0FBTyxDQUFDQyxHQUFHLENBQUMsK0JBQStCLEdBQUNDLG9CQUFRLENBQUNDLFVBQVUsQ0FBQ0UsU0FBUyxDQUFDO01BQzFFLElBQUdILG9CQUFRLENBQUNDLFVBQVUsQ0FBQ0MsYUFBYSxJQUFFRixvQkFBUSxDQUFDQyxVQUFVLENBQUNFLFNBQVMsRUFBQztRQUNoRTtRQUNBLElBQUksQ0FBQ1YsYUFBYSxDQUFDRSxNQUFNLEdBQUcsSUFBSTtRQUNoQyxJQUFJLENBQUNKLFNBQVMsQ0FBQ0ksTUFBTSxHQUFHLEtBQUs7TUFDakMsQ0FBQyxNQUFJO1FBQ0QsSUFBSSxDQUFDRixhQUFhLENBQUNFLE1BQU0sR0FBRyxLQUFLO1FBQ2pDLElBQUksQ0FBQ0osU0FBUyxDQUFDSSxNQUFNLEdBQUcsSUFBSTtNQUNoQztJQUNKLENBQUMsQ0FBQ1MsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDOztJQUViO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7O0lBRUFKLG9CQUFRLENBQUNLLE1BQU0sQ0FBQ0MsbUJBQW1CLENBQUMsVUFBU0MsSUFBSSxFQUFDO01BQzlDVCxPQUFPLENBQUNDLEdBQUcsQ0FBQyx5Q0FBeUMsR0FBQ1MsSUFBSSxDQUFDQyxTQUFTLENBQUNGLElBQUksQ0FBQyxDQUFDO01BQzNFUCxvQkFBUSxDQUFDQyxVQUFVLENBQUNDLGFBQWEsR0FBR0ssSUFBSTtNQUN4QyxJQUFHUCxvQkFBUSxDQUFDQyxVQUFVLENBQUNDLGFBQWEsSUFBRUYsb0JBQVEsQ0FBQ0MsVUFBVSxDQUFDRSxTQUFTLEVBQUM7UUFDaEU7UUFDQSxJQUFJLENBQUNWLGFBQWEsQ0FBQ0UsTUFBTSxHQUFHLElBQUk7UUFDaEMsSUFBSSxDQUFDSixTQUFTLENBQUNJLE1BQU0sR0FBRyxLQUFLO01BQ2pDLENBQUMsTUFBSTtRQUNELElBQUksQ0FBQ0YsYUFBYSxDQUFDRSxNQUFNLEdBQUcsS0FBSztRQUNqQyxJQUFJLENBQUNKLFNBQVMsQ0FBQ0ksTUFBTSxHQUFHLElBQUk7TUFDaEM7SUFFSixDQUFDLENBQUNTLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztFQUNqQixDQUFDO0VBRURNLEtBQUssV0FBQUEsTUFBQSxFQUFJLENBRVQsQ0FBQztFQUVEO0VBRUFDLGFBQWEsV0FBQUEsY0FBQ0MsS0FBSyxFQUFDQyxVQUFVLEVBQUM7SUFDM0IsUUFBT0EsVUFBVTtNQUNiLEtBQUssV0FBVztRQUNaZixPQUFPLENBQUNDLEdBQUcsQ0FBQyxXQUFXLENBQUM7UUFDeEJDLG9CQUFRLENBQUNLLE1BQU0sQ0FBQ1MsWUFBWSxFQUFFO1FBQzlCO01BQ0osS0FBSyxXQUFXO1FBQ1o7UUFDQTtRQUNBO1FBQ0NoQixPQUFPLENBQUNDLEdBQUcsQ0FBQyxXQUFXLENBQUM7UUFDeEJDLG9CQUFRLENBQUNLLE1BQU0sQ0FBQ1UsWUFBWSxDQUFDLFVBQVNDLEdBQUcsRUFBQ1QsSUFBSSxFQUFDO1VBQzVDLElBQUdTLEdBQUcsSUFBRSxDQUFDLEVBQUM7WUFDTmxCLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGtCQUFrQixHQUFDaUIsR0FBRyxDQUFDO1VBQ3ZDLENBQUMsTUFBSTtZQUNEbEIsT0FBTyxDQUFDQyxHQUFHLENBQUMsbUJBQW1CLEdBQUVTLElBQUksQ0FBQ0MsU0FBUyxDQUFDRixJQUFJLENBQUMsQ0FBQztVQUUxRDtRQUNILENBQUMsQ0FBQztRQUNGO01BQ0w7UUFDSTtJQUFLO0VBRWpCO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbXlnbG9iYWwgZnJvbSBcIi4uLy4uL215Z29sYmFsLmpzXCJcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgYnRuX3JlYWR5OmNjLk5vZGUsXHJcbiAgICAgICAgYnRuX2dhbWVzdGFydDpjYy5Ob2RlLFxyXG4gICAgfSxcclxuXHJcbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcclxuXHJcbiAgICBvbkxvYWQgKCkge1xyXG5cclxuICAgICAgICB0aGlzLmJ0bl9nYW1lc3RhcnQuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB0aGlzLmJ0bl9yZWFkeS5hY3RpdmUgPSBmYWxzZVxyXG5cclxuICAgICAgICAvL+ebkeWQrOacrOWcsOeahOWPkemAgeeahOa2iOaBr1xyXG4gICAgICAgIHRoaXMubm9kZS5vbihcImluaXRcIixmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcImdhbWUgYmVmb3JldWkgaW5pdFwiKVxyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIm15Z2xvYmFsLnBsYXllckRhdGEuaG91c2VtYW5hZ2VpZFwiK215Z2xvYmFsLnBsYXllckRhdGEuaG91c2VtYW5hZ2VpZClcclxuICAgICAgICAgICAgY29uc29sZS5sb2coXCJteWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRFwiK215Z2xvYmFsLnBsYXllckRhdGEuYWNjb3VudElEKVxyXG4gICAgICAgICAgICBpZihteWdsb2JhbC5wbGF5ZXJEYXRhLmhvdXNlbWFuYWdlaWQ9PW15Z2xvYmFsLnBsYXllckRhdGEuYWNjb3VudElEKXtcclxuICAgICAgICAgICAgICAgIC8v6Ieq5bex5bCx5piv5oi/5Li7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmJ0bl9nYW1lc3RhcnQuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICAgICAgdGhpcy5idG5fcmVhZHkuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgfWVsc2V7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmJ0bl9nYW1lc3RhcnQuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgICAgIHRoaXMuYnRuX3JlYWR5LmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgLy/nm5HlkKzmnI3liqHlmajlj5HpgIHmnaXnmoTmtojmga9cclxuICAgICAgICAvLyBteWdsb2JhbC5zb2NrZXQub25HYW1lU3RhcnQoZnVuY3Rpb24oKXtcclxuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coXCJnYW1lYnJmb3JlVUkgb25HYW1lU3RhcnQgcmV2aWNlXCIpXHJcbiAgICAgICAgLy8gICAgIHRoaXMubm9kZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgIC8vIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgbXlnbG9iYWwuc29ja2V0Lm9uQ2hhbmdlSG91c2VNYW5hZ2UoZnVuY3Rpb24oZGF0YSl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZ2FtZWJyZm9yZVVJIG9uQ2hhbmdlSG91c2VNYW5hZ2UgcmV2aWNlXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgIG15Z2xvYmFsLnBsYXllckRhdGEuaG91c2VtYW5hZ2VpZCA9IGRhdGFcclxuICAgICAgICAgICAgaWYobXlnbG9iYWwucGxheWVyRGF0YS5ob3VzZW1hbmFnZWlkPT1teWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRCl7XHJcbiAgICAgICAgICAgICAgICAvL+iHquW3seWwseaYr+aIv+S4u1xyXG4gICAgICAgICAgICAgICAgdGhpcy5idG5fZ2FtZXN0YXJ0LmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgICAgIHRoaXMuYnRuX3JlYWR5LmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgIH1lbHNle1xyXG4gICAgICAgICAgICAgICAgdGhpcy5idG5fZ2FtZXN0YXJ0LmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICB0aGlzLmJ0bl9yZWFkeS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG4gICAgfSxcclxuXHJcbiAgICBzdGFydCAoKSB7XHJcblxyXG4gICAgfSxcclxuXHJcbiAgICAvLyB1cGRhdGUgKGR0KSB7fSxcclxuICAgIFxyXG4gICAgb25CdXR0b25DbGljayhldmVudCxjdXN0b21EYXRhKXtcclxuICAgICAgICBzd2l0Y2goY3VzdG9tRGF0YSl7XHJcbiAgICAgICAgICAgIGNhc2UgXCJidG5fcmVhZHlcIjpcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiYnRuX3JlYWR5XCIpXHJcbiAgICAgICAgICAgICAgICBteWdsb2JhbC5zb2NrZXQucmVxdWVzdFJlYWR5KClcclxuICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgIGNhc2UgXCJidG5fc3RhcnRcIjpcclxuICAgICAgICAgICAgICAgIC8vIGlmKGlzb3Blbl9zb3VuZCl7XHJcbiAgICAgICAgICAgICAgICAvLyAgICBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvc3RhcnRfYS5vZ2dcIikpIFxyXG4gICAgICAgICAgICAgICAgLy8gIH1cclxuICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImJ0bl9zdGFydFwiKVxyXG4gICAgICAgICAgICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0U3RhcnQoZnVuY3Rpb24oZXJyLGRhdGEpe1xyXG4gICAgICAgICAgICAgICAgICAgIGlmKGVyciE9MCl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwicmVxdWVzdFN0YXJ0IGVyclwiK2VycilcclxuICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJyZXF1ZXN0U3RhcnQgZGF0YVwiKyBKU09OLnN0cmluZ2lmeShkYXRhKSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICAgYnJlYWsgICAgXHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgIH1cclxuICAgIH1cclxufSk7XHJcbiJdfQ==