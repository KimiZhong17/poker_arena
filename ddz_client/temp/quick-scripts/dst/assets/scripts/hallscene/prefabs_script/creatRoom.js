
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/hallscene/prefabs_script/creatRoom.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e85c8xPVuxKX5zdxLJ1e12h', 'creatRoom');
// scripts/hallscene/prefabs_script/creatRoom.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {},
  // LIFE-CYCLE CALLBACKS:
  // onLoad () {},
  start: function start() {},
  _createroom: function _createroom(rate) {
    if (rate < 0 || rate > 4) {
      console.log("create room rate error" + rate);
      return;
    }
    var global = 0;
    if (rate == 1) {
      global = 10;
    } else if (rate == 2) {
      global = 20;
    } else if (rate == 3) {
      global = 30;
    } else if (rate == 4) {
      global = 40;
    }
    var room_para = {
      global: global,
      rate: rate
    };
    //播放一个等待动画
    _mygolbal["default"].socket.request_creatroom(room_para, function (err, result) {
      if (err != 0) {
        console.log("create_room err:" + err);
      } else {
        console.log("create_room" + JSON.stringify(result));
        //网络数据包
        _mygolbal["default"].playerData.bottom = result.bottom;
        _mygolbal["default"].playerData.rate = result.rate;
        cc.director.loadScene("gameScene");
      }
    });
  },
  // update (dt) {},
  onButtonClick: function onButtonClick(event, customData) {
    switch (customData) {
      case "create_room_1":
        this._createroom(1);
        break;
      case "create_room_2":
        this._createroom(2);
        break;
      case "create_room_3":
        this._createroom(3);
        break;
      case "create_room_4":
        this._createroom(4);
        break;
      case "create_room_close":
        this.node.destroy();
        break;
      default:
        break;
    }
    this.node.destroy();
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcaGFsbHNjZW5lXFxwcmVmYWJzX3NjcmlwdFxcY3JlYXRSb29tLmpzIl0sIm5hbWVzIjpbIl9teWdvbGJhbCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwib2JqIiwiX19lc01vZHVsZSIsImNjIiwiQ2xhc3MiLCJDb21wb25lbnQiLCJwcm9wZXJ0aWVzIiwic3RhcnQiLCJfY3JlYXRlcm9vbSIsInJhdGUiLCJjb25zb2xlIiwibG9nIiwiZ2xvYmFsIiwicm9vbV9wYXJhIiwibXlnbG9iYWwiLCJzb2NrZXQiLCJyZXF1ZXN0X2NyZWF0cm9vbSIsImVyciIsInJlc3VsdCIsIkpTT04iLCJzdHJpbmdpZnkiLCJwbGF5ZXJEYXRhIiwiYm90dG9tIiwiZGlyZWN0b3IiLCJsb2FkU2NlbmUiLCJvbkJ1dHRvbkNsaWNrIiwiZXZlbnQiLCJjdXN0b21EYXRhIiwibm9kZSIsImRlc3Ryb3kiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsU0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQXdDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsZ0JBQUFBLEdBQUE7QUFDeENFLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUUsQ0FFWixDQUFDO0VBRUQ7RUFFQTtFQUVBQyxLQUFLLFdBQUFBLE1BQUEsRUFBSSxDQUVULENBQUM7RUFFREMsV0FBVyxXQUFBQSxZQUFDQyxJQUFJLEVBQUM7SUFDYixJQUFHQSxJQUFJLEdBQUMsQ0FBQyxJQUFJQSxJQUFJLEdBQUMsQ0FBQyxFQUFDO01BQ2hCQyxPQUFPLENBQUNDLEdBQUcsQ0FBQyx3QkFBd0IsR0FBRUYsSUFBSSxDQUFDO01BQzNDO0lBQ0o7SUFFQSxJQUFJRyxNQUFNLEdBQUcsQ0FBQztJQUNkLElBQUlILElBQUksSUFBRSxDQUFDLEVBQUM7TUFDUkcsTUFBTSxHQUFHLEVBQUU7SUFDZixDQUFDLE1BQUssSUFBR0gsSUFBSSxJQUFFLENBQUMsRUFBQztNQUNiRyxNQUFNLEdBQUcsRUFBRTtJQUNmLENBQUMsTUFBSyxJQUFHSCxJQUFJLElBQUUsQ0FBQyxFQUFDO01BQ2JHLE1BQU0sR0FBRyxFQUFFO0lBQ2YsQ0FBQyxNQUFLLElBQUdILElBQUksSUFBRSxDQUFDLEVBQUM7TUFDYkcsTUFBTSxHQUFHLEVBQUU7SUFDZjtJQUVBLElBQUlDLFNBQVMsR0FBRztNQUNSRCxNQUFNLEVBQUNBLE1BQU07TUFDYkgsSUFBSSxFQUFDQTtJQUNMLENBQUM7SUFDRDtJQUNBSyxvQkFBUSxDQUFDQyxNQUFNLENBQUNDLGlCQUFpQixDQUFDSCxTQUFTLEVBQUMsVUFBU0ksR0FBRyxFQUFDQyxNQUFNLEVBQUM7TUFDNUQsSUFBSUQsR0FBRyxJQUFFLENBQUMsRUFBQztRQUNQUCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxrQkFBa0IsR0FBQ00sR0FBRyxDQUFDO01BQ3ZDLENBQUMsTUFBSTtRQUNEUCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxhQUFhLEdBQUdRLElBQUksQ0FBQ0MsU0FBUyxDQUFDRixNQUFNLENBQUMsQ0FBQztRQUNuRDtRQUNBSixvQkFBUSxDQUFDTyxVQUFVLENBQUNDLE1BQU0sR0FBR0osTUFBTSxDQUFDSSxNQUFNO1FBQzFDUixvQkFBUSxDQUFDTyxVQUFVLENBQUNaLElBQUksR0FBR1MsTUFBTSxDQUFDVCxJQUFJO1FBQ3RDTixFQUFFLENBQUNvQixRQUFRLENBQUNDLFNBQVMsQ0FBQyxXQUFXLENBQUM7TUFDdEM7SUFFSixDQUFDLENBQUM7RUFDZCxDQUFDO0VBRUQ7RUFDQUMsYUFBYSxXQUFBQSxjQUFDQyxLQUFLLEVBQUNDLFVBQVUsRUFBQztJQUMzQixRQUFPQSxVQUFVO01BQ2IsS0FBSyxlQUFlO1FBQ2QsSUFBSSxDQUFDbkIsV0FBVyxDQUFDLENBQUMsQ0FBQztRQUNuQjtNQUNOLEtBQUssZUFBZTtRQUNkLElBQUksQ0FBQ0EsV0FBVyxDQUFDLENBQUMsQ0FBQztRQUNuQjtNQUNOLEtBQUssZUFBZTtRQUNkLElBQUksQ0FBQ0EsV0FBVyxDQUFDLENBQUMsQ0FBQztRQUNuQjtNQUNOLEtBQUssZUFBZTtRQUNkLElBQUksQ0FBQ0EsV0FBVyxDQUFDLENBQUMsQ0FBQztRQUNuQjtNQUNOLEtBQUssbUJBQW1CO1FBQ2xCLElBQUksQ0FBQ29CLElBQUksQ0FBQ0MsT0FBTyxFQUFFO1FBQ3JCO01BQ0o7UUFDSTtJQUFLO0lBRWIsSUFBSSxDQUFDRCxJQUFJLENBQUNDLE9BQU8sRUFBRTtFQUV2QjtBQUVKLENBQUMsQ0FBQyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG15Z2xvYmFsIGZyb20gXCIuLi8uLi9teWdvbGJhbC5qc1wiXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgXHJcbiAgICB9LFxyXG5cclxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxyXG5cclxuICAgIC8vIG9uTG9hZCAoKSB7fSxcclxuXHJcbiAgICBzdGFydCAoKSB7XHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBfY3JlYXRlcm9vbShyYXRlKXtcclxuICAgICAgICBpZihyYXRlPDAgfHwgcmF0ZT40KXtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coXCJjcmVhdGUgcm9vbSByYXRlIGVycm9yXCIrIHJhdGUpXHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdmFyIGdsb2JhbCA9IDBcclxuICAgICAgICBpZiAocmF0ZT09MSl7XHJcbiAgICAgICAgICAgIGdsb2JhbCA9IDEwXHJcbiAgICAgICAgfWVsc2UgaWYocmF0ZT09Mil7XHJcbiAgICAgICAgICAgIGdsb2JhbCA9IDIwXHJcbiAgICAgICAgfWVsc2UgaWYocmF0ZT09Myl7XHJcbiAgICAgICAgICAgIGdsb2JhbCA9IDMwXHJcbiAgICAgICAgfWVsc2UgaWYocmF0ZT09NCl7XHJcbiAgICAgICAgICAgIGdsb2JhbCA9IDQwXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB2YXIgcm9vbV9wYXJhID0ge1xyXG4gICAgICAgICAgICAgICAgZ2xvYmFsOmdsb2JhbCxcclxuICAgICAgICAgICAgICAgIHJhdGU6cmF0ZVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgLy/mkq3mlL7kuIDkuKrnrYnlvoXliqjnlLtcclxuICAgICAgICAgICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0X2NyZWF0cm9vbShyb29tX3BhcmEsZnVuY3Rpb24oZXJyLHJlc3VsdCl7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGVyciE9MCl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiY3JlYXRlX3Jvb20gZXJyOlwiK2VycilcclxuICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJjcmVhdGVfcm9vbVwiICsgSlNPTi5zdHJpbmdpZnkocmVzdWx0KSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgLy/nvZHnu5zmlbDmja7ljIVcclxuICAgICAgICAgICAgICAgICAgICAgICAgbXlnbG9iYWwucGxheWVyRGF0YS5ib3R0b20gPSByZXN1bHQuYm90dG9tXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG15Z2xvYmFsLnBsYXllckRhdGEucmF0ZSA9IHJlc3VsdC5yYXRlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNjLmRpcmVjdG9yLmxvYWRTY2VuZShcImdhbWVTY2VuZVwiKVxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgfSxcclxuXHJcbiAgICAvLyB1cGRhdGUgKGR0KSB7fSxcclxuICAgIG9uQnV0dG9uQ2xpY2soZXZlbnQsY3VzdG9tRGF0YSl7XHJcbiAgICAgICAgc3dpdGNoKGN1c3RvbURhdGEpe1xyXG4gICAgICAgICAgICBjYXNlIFwiY3JlYXRlX3Jvb21fMVwiOlxyXG4gICAgICAgICAgICAgICAgICB0aGlzLl9jcmVhdGVyb29tKDEpXHJcbiAgICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgIGNhc2UgXCJjcmVhdGVfcm9vbV8yXCI6XHJcbiAgICAgICAgICAgICAgICAgIHRoaXMuX2NyZWF0ZXJvb20oMilcclxuICAgICAgICAgICAgICAgICAgYnJlYWtcclxuICAgICAgICAgICAgY2FzZSBcImNyZWF0ZV9yb29tXzNcIjpcclxuICAgICAgICAgICAgICAgICAgdGhpcy5fY3JlYXRlcm9vbSgzKVxyXG4gICAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBjYXNlIFwiY3JlYXRlX3Jvb21fNFwiOlxyXG4gICAgICAgICAgICAgICAgICB0aGlzLl9jcmVhdGVyb29tKDQpXHJcbiAgICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgIGNhc2UgXCJjcmVhdGVfcm9vbV9jbG9zZVwiOlxyXG4gICAgICAgICAgICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpIFxyXG4gICAgICAgICAgICAgICAgYnJlYWsgICAgICAgXHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpIFxyXG5cclxuICAgIH1cclxuXHJcbn0pO1xyXG4iXX0=