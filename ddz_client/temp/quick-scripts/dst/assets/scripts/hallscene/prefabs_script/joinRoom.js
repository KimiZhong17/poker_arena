
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/hallscene/prefabs_script/joinRoom.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9b543i+qr1Px4nfSdBwSJcb', 'joinRoom');
// scripts/hallscene/prefabs_script/joinRoom.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    joinids: {
      type: cc.Label,
      "default": []
    }
  },
  // LIFE-CYCLE CALLBACKS:
  onLoad: function onLoad() {
    this.joinid = "";
    this.cur_input_count = -1;
  },
  start: function start() {},
  //  update (dt) {
  //  },
  onButtonClick: function onButtonClick(event, customData) {
    if (customData.length === 1) {
      this.joinid += customData;
      this.cur_input_count += 1;
      this.joinids[this.cur_input_count].string = customData;
      //console.log("joinid.length:"+this.joinid.length)
      if (this.joinid.length >= 6) {
        //判断加入房间逻辑
        var room_para = {
          roomid: this.joinid
        };
        _mygolbal["default"].socket.request_jion(room_para, function (err, result) {
          if (err) {
            console.log("err" + err);
          } else {
            console.log("join room sucess" + JSON.stringify(result));
            _mygolbal["default"].playerData.bottom = result.bottom;
            _mygolbal["default"].playerData.rate = result.rate;
            cc.director.loadScene("gameScene");
          }
        });
        return;
      }
      console.log("customData:" + customData);
    }
    switch (customData) {
      case "back":
        if (this.cur_input_count < 0) {
          return;
        }
        this.joinids[this.cur_input_count].string = "";
        this.cur_input_count -= 1;
        this.joinid = this.joinid.substring(0, this.joinid.length - 1);
        break;
      case "clear":
        for (var i = 0; i < 6; ++i) {
          this.joinids[i].string = "";
        }
        this.joinid = "";
        this.cur_input_count = -1;
        break;
      case "close":
        this.node.destroy();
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcaGFsbHNjZW5lXFxwcmVmYWJzX3NjcmlwdFxcam9pblJvb20uanMiXSwibmFtZXMiOlsiX215Z29sYmFsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJqb2luaWRzIiwidHlwZSIsIkxhYmVsIiwib25Mb2FkIiwiam9pbmlkIiwiY3VyX2lucHV0X2NvdW50Iiwic3RhcnQiLCJvbkJ1dHRvbkNsaWNrIiwiZXZlbnQiLCJjdXN0b21EYXRhIiwibGVuZ3RoIiwic3RyaW5nIiwicm9vbV9wYXJhIiwicm9vbWlkIiwibXlnbG9iYWwiLCJzb2NrZXQiLCJyZXF1ZXN0X2ppb24iLCJlcnIiLCJyZXN1bHQiLCJjb25zb2xlIiwibG9nIiwiSlNPTiIsInN0cmluZ2lmeSIsInBsYXllckRhdGEiLCJib3R0b20iLCJyYXRlIiwiZGlyZWN0b3IiLCJsb2FkU2NlbmUiLCJzdWJzdHJpbmciLCJpIiwibm9kZSIsImRlc3Ryb3kiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsU0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQXdDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsZ0JBQUFBLEdBQUE7QUFFeENFLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDVkMsT0FBTyxFQUFDO01BQ0pDLElBQUksRUFBRUwsRUFBRSxDQUFDTSxLQUFLO01BQ2QsV0FBUTtJQUNaO0VBRUYsQ0FBQztFQUVEO0VBRUFDLE1BQU0sV0FBQUEsT0FBQSxFQUFJO0lBQ04sSUFBSSxDQUFDQyxNQUFNLEdBQUcsRUFBRTtJQUNoQixJQUFJLENBQUNDLGVBQWUsR0FBRyxDQUFDLENBQUM7RUFDN0IsQ0FBQztFQUVEQyxLQUFLLFdBQUFBLE1BQUEsRUFBSSxDQUVULENBQUM7RUFFRDtFQUVBO0VBRUFDLGFBQWEsV0FBQUEsY0FBQ0MsS0FBSyxFQUFDQyxVQUFVLEVBQUM7SUFDM0IsSUFBR0EsVUFBVSxDQUFDQyxNQUFNLEtBQUcsQ0FBQyxFQUFDO01BQ3JCLElBQUksQ0FBQ04sTUFBTSxJQUFJSyxVQUFVO01BQ3pCLElBQUksQ0FBQ0osZUFBZSxJQUFJLENBQUM7TUFDekIsSUFBSSxDQUFDTCxPQUFPLENBQUMsSUFBSSxDQUFDSyxlQUFlLENBQUMsQ0FBQ00sTUFBTSxHQUFHRixVQUFVO01BQ3REO01BQ0EsSUFBRyxJQUFJLENBQUNMLE1BQU0sQ0FBQ00sTUFBTSxJQUFFLENBQUMsRUFBQztRQUNyQjtRQUNBLElBQUlFLFNBQVMsR0FBRztVQUNaQyxNQUFNLEVBQUMsSUFBSSxDQUFDVDtRQUNoQixDQUFDO1FBQ0RVLG9CQUFRLENBQUNDLE1BQU0sQ0FBQ0MsWUFBWSxDQUFDSixTQUFTLEVBQUMsVUFBU0ssR0FBRyxFQUFDQyxNQUFNLEVBQUM7VUFDdkQsSUFBSUQsR0FBRyxFQUFDO1lBQ0pFLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLEtBQUssR0FBRUgsR0FBRyxDQUFDO1VBQzNCLENBQUMsTUFBSTtZQUNERSxPQUFPLENBQUNDLEdBQUcsQ0FBQyxrQkFBa0IsR0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNKLE1BQU0sQ0FBQyxDQUFDO1lBQ3RESixvQkFBUSxDQUFDUyxVQUFVLENBQUNDLE1BQU0sR0FBR04sTUFBTSxDQUFDTSxNQUFNO1lBQzFDVixvQkFBUSxDQUFDUyxVQUFVLENBQUNFLElBQUksR0FBR1AsTUFBTSxDQUFDTyxJQUFJO1lBQ3RDN0IsRUFBRSxDQUFDOEIsUUFBUSxDQUFDQyxTQUFTLENBQUMsV0FBVyxDQUFDO1VBQ3RDO1FBQ0osQ0FBQyxDQUFDO1FBQ0Y7TUFDSjtNQUVBUixPQUFPLENBQUNDLEdBQUcsQ0FBQyxhQUFhLEdBQUVYLFVBQVUsQ0FBQztJQUUxQztJQUNBLFFBQU9BLFVBQVU7TUFDYixLQUFLLE1BQU07UUFDUCxJQUFHLElBQUksQ0FBQ0osZUFBZSxHQUFDLENBQUMsRUFBQztVQUN0QjtRQUNKO1FBQ0EsSUFBSSxDQUFDTCxPQUFPLENBQUMsSUFBSSxDQUFDSyxlQUFlLENBQUMsQ0FBQ00sTUFBTSxHQUFHLEVBQUU7UUFDOUMsSUFBSSxDQUFDTixlQUFlLElBQUcsQ0FBQztRQUN4QixJQUFJLENBQUNELE1BQU0sR0FBRyxJQUFJLENBQUNBLE1BQU0sQ0FBQ3dCLFNBQVMsQ0FBQyxDQUFDLEVBQUMsSUFBSSxDQUFDeEIsTUFBTSxDQUFDTSxNQUFNLEdBQUMsQ0FBQyxDQUFDO1FBQzNEO01BQ0osS0FBSyxPQUFPO1FBQ1IsS0FBSSxJQUFJbUIsQ0FBQyxHQUFDLENBQUMsRUFBQ0EsQ0FBQyxHQUFDLENBQUMsRUFBQyxFQUFFQSxDQUFDLEVBQUM7VUFDaEIsSUFBSSxDQUFDN0IsT0FBTyxDQUFDNkIsQ0FBQyxDQUFDLENBQUNsQixNQUFNLEdBQUcsRUFBRTtRQUUvQjtRQUNBLElBQUksQ0FBQ1AsTUFBTSxHQUFHLEVBQUU7UUFDaEIsSUFBSSxDQUFDQyxlQUFlLEdBQUcsQ0FBQyxDQUFDO1FBQ3pCO01BQ0osS0FBSyxPQUFPO1FBQ1QsSUFBSSxDQUFDeUIsSUFBSSxDQUFDQyxPQUFPLEVBQUU7UUFDbkI7TUFDSDtRQUNJO0lBQUs7RUFFakI7QUFDSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBteWdsb2JhbCBmcm9tIFwiLi4vLi4vbXlnb2xiYWwuanNcIlxyXG5cclxuY2MuQ2xhc3Moe1xyXG4gICAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG4gICAgXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgIGpvaW5pZHM6e1xyXG4gICAgICAgICAgdHlwZTogY2MuTGFiZWwsXHJcbiAgICAgICAgICBkZWZhdWx0OltdLFxyXG4gICAgICB9XHJcbiAgICBcclxuICAgIH0sXHJcblxyXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XHJcblxyXG4gICAgb25Mb2FkICgpIHtcclxuICAgICAgICB0aGlzLmpvaW5pZCA9IFwiXCI7XHJcbiAgICAgICAgdGhpcy5jdXJfaW5wdXRfY291bnQgPSAtMVxyXG4gICAgfSxcclxuXHJcbiAgICBzdGFydCAoKSB7XHJcblxyXG4gICAgfSxcclxuXHJcbiAgICAvLyAgdXBkYXRlIChkdCkge1xyXG4gICAgICAgIFxyXG4gICAgLy8gIH0sXHJcblxyXG4gICAgb25CdXR0b25DbGljayhldmVudCxjdXN0b21EYXRhKXtcclxuICAgICAgICBpZihjdXN0b21EYXRhLmxlbmd0aD09PTEpe1xyXG4gICAgICAgICAgICB0aGlzLmpvaW5pZCArPSBjdXN0b21EYXRhXHJcbiAgICAgICAgICAgIHRoaXMuY3VyX2lucHV0X2NvdW50ICs9IDFcclxuICAgICAgICAgICAgdGhpcy5qb2luaWRzW3RoaXMuY3VyX2lucHV0X2NvdW50XS5zdHJpbmcgPSBjdXN0b21EYXRhXHJcbiAgICAgICAgICAgIC8vY29uc29sZS5sb2coXCJqb2luaWQubGVuZ3RoOlwiK3RoaXMuam9pbmlkLmxlbmd0aClcclxuICAgICAgICAgICAgaWYodGhpcy5qb2luaWQubGVuZ3RoPj02KXtcclxuICAgICAgICAgICAgICAgIC8v5Yik5pat5Yqg5YWl5oi/6Ze06YC76L6RXHJcbiAgICAgICAgICAgICAgICB2YXIgcm9vbV9wYXJhID0ge1xyXG4gICAgICAgICAgICAgICAgICAgIHJvb21pZDp0aGlzLmpvaW5pZCxcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0X2ppb24ocm9vbV9wYXJhLGZ1bmN0aW9uKGVycixyZXN1bHQpe1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChlcnIpe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImVyclwiKyBlcnIpXHJcbiAgICAgICAgICAgICAgICAgICAgfWVsc2V7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiam9pbiByb29tIHN1Y2Vzc1wiK0pTT04uc3RyaW5naWZ5KHJlc3VsdCkpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG15Z2xvYmFsLnBsYXllckRhdGEuYm90dG9tID0gcmVzdWx0LmJvdHRvbVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBteWdsb2JhbC5wbGF5ZXJEYXRhLnJhdGUgPSByZXN1bHQucmF0ZVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjYy5kaXJlY3Rvci5sb2FkU2NlbmUoXCJnYW1lU2NlbmVcIilcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiY3VzdG9tRGF0YTpcIisgY3VzdG9tRGF0YSlcclxuICAgICAgICAgICAgXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHN3aXRjaChjdXN0b21EYXRhKXtcclxuICAgICAgICAgICAgY2FzZSBcImJhY2tcIjpcclxuICAgICAgICAgICAgICAgIGlmKHRoaXMuY3VyX2lucHV0X2NvdW50PDApe1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgdGhpcy5qb2luaWRzW3RoaXMuY3VyX2lucHV0X2NvdW50XS5zdHJpbmcgPSBcIlwiXHJcbiAgICAgICAgICAgICAgICB0aGlzLmN1cl9pbnB1dF9jb3VudCAtPTFcclxuICAgICAgICAgICAgICAgIHRoaXMuam9pbmlkID0gdGhpcy5qb2luaWQuc3Vic3RyaW5nKDAsdGhpcy5qb2luaWQubGVuZ3RoLTEpXHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBjYXNlIFwiY2xlYXJcIjpcclxuICAgICAgICAgICAgICAgIGZvcih2YXIgaT0wO2k8NjsrK2kpe1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuam9pbmlkc1tpXS5zdHJpbmcgPSBcIlwiXHJcbiAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB0aGlzLmpvaW5pZCA9IFwiXCJcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VyX2lucHV0X2NvdW50ID0gLTFcclxuICAgICAgICAgICAgICAgIGJyZWFrICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICBjYXNlIFwiY2xvc2VcIjpcclxuICAgICAgICAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKVxyXG4gICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBkZWZhdWx0OlxyXG4gICAgICAgICAgICAgICAgYnJlYWtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbn0pO1xyXG4iXX0=