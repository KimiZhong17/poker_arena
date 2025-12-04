
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/hallscene/hallScene.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9eee7bdCqVB/LXv3XqKAza9', 'hallScene');
// scripts/hallscene/hallScene.js

"use strict";

var _mygolbal = _interopRequireDefault(require("./../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    nickname_label: cc.Label,
    headimage: cc.Sprite,
    gobal_count: cc.Label,
    creatroom_prefabs: cc.Prefab,
    joinroom_prefabs: cc.Prefab
  },
  // LIFE-CYCLE CALLBACKS:
  onLoad: function onLoad() {
    this.nickname_label = _mygolbal["default"].playerData.nickName;
    this.gobal_count.string = ":" + _mygolbal["default"].playerData.gobal_count;
  },
  start: function start() {},
  // update (dt) {},
  onButtonClick: function onButtonClick(event, customData) {
    switch (customData) {
      case "create_room":
        var creator_Room = cc.instantiate(this.creatroom_prefabs);
        creator_Room.parent = this.node;
        creator_Room.zIndex = 100;
        break;
      case "join_room":
        var join_Room = cc.instantiate(this.joinroom_prefabs);
        join_Room.parent = this.node;
        join_Room.zIndex = 100;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcaGFsbHNjZW5lXFxoYWxsU2NlbmUuanMiXSwibmFtZXMiOlsiX215Z29sYmFsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJuaWNrbmFtZV9sYWJlbCIsIkxhYmVsIiwiaGVhZGltYWdlIiwiU3ByaXRlIiwiZ29iYWxfY291bnQiLCJjcmVhdHJvb21fcHJlZmFicyIsIlByZWZhYiIsImpvaW5yb29tX3ByZWZhYnMiLCJvbkxvYWQiLCJteWdsb2JhbCIsInBsYXllckRhdGEiLCJuaWNrTmFtZSIsInN0cmluZyIsInN0YXJ0Iiwib25CdXR0b25DbGljayIsImV2ZW50IiwiY3VzdG9tRGF0YSIsImNyZWF0b3JfUm9vbSIsImluc3RhbnRpYXRlIiwicGFyZW50Iiwibm9kZSIsInpJbmRleCIsImpvaW5fUm9vbSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxTQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFBdUMsU0FBQUQsdUJBQUFFLEdBQUEsV0FBQUEsR0FBQSxJQUFBQSxHQUFBLENBQUFDLFVBQUEsR0FBQUQsR0FBQSxnQkFBQUEsR0FBQTtBQUV2Q0UsRUFBRSxDQUFDQyxLQUFLLENBQUM7RUFDTCxXQUFTRCxFQUFFLENBQUNFLFNBQVM7RUFFckJDLFVBQVUsRUFBRTtJQUNSQyxjQUFjLEVBQUNKLEVBQUUsQ0FBQ0ssS0FBSztJQUN2QkMsU0FBUyxFQUFDTixFQUFFLENBQUNPLE1BQU07SUFDbkJDLFdBQVcsRUFBQ1IsRUFBRSxDQUFDSyxLQUFLO0lBQ3BCSSxpQkFBaUIsRUFBQ1QsRUFBRSxDQUFDVSxNQUFNO0lBQzNCQyxnQkFBZ0IsRUFBQ1gsRUFBRSxDQUFDVTtFQUN4QixDQUFDO0VBRUQ7RUFFQUUsTUFBTSxXQUFBQSxPQUFBLEVBQUk7SUFDUCxJQUFJLENBQUNSLGNBQWMsR0FBR1Msb0JBQVEsQ0FBQ0MsVUFBVSxDQUFDQyxRQUFRO0lBQ2xELElBQUksQ0FBQ1AsV0FBVyxDQUFDUSxNQUFNLEdBQUcsR0FBRyxHQUFHSCxvQkFBUSxDQUFDQyxVQUFVLENBQUNOLFdBQVc7RUFDakUsQ0FBQztFQUVGUyxLQUFLLFdBQUFBLE1BQUEsRUFBSSxDQUVULENBQUM7RUFFRDtFQUVBQyxhQUFhLFdBQUFBLGNBQUNDLEtBQUssRUFBQ0MsVUFBVSxFQUFDO0lBQzNCLFFBQU9BLFVBQVU7TUFDYixLQUFLLGFBQWE7UUFDZCxJQUFJQyxZQUFZLEdBQUdyQixFQUFFLENBQUNzQixXQUFXLENBQUMsSUFBSSxDQUFDYixpQkFBaUIsQ0FBQztRQUN6RFksWUFBWSxDQUFDRSxNQUFNLEdBQUcsSUFBSSxDQUFDQyxJQUFJO1FBQy9CSCxZQUFZLENBQUNJLE1BQU0sR0FBRyxHQUFHO1FBQ3pCO01BQ0osS0FBSyxXQUFXO1FBQ1osSUFBSUMsU0FBUyxHQUFHMUIsRUFBRSxDQUFDc0IsV0FBVyxDQUFDLElBQUksQ0FBQ1gsZ0JBQWdCLENBQUM7UUFDckRlLFNBQVMsQ0FBQ0gsTUFBTSxHQUFHLElBQUksQ0FBQ0MsSUFBSTtRQUM1QkUsU0FBUyxDQUFDRCxNQUFNLEdBQUcsR0FBRztRQUN0QjtNQUNKO1FBQ0k7SUFBSztFQUVqQjtBQUNKLENBQUMsQ0FBQyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG15Z2xvYmFsIGZyb20gXCIuLy4uL215Z29sYmFsLmpzXCJcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCwgXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIG5pY2tuYW1lX2xhYmVsOmNjLkxhYmVsLFxyXG4gICAgICAgIGhlYWRpbWFnZTpjYy5TcHJpdGUsXHJcbiAgICAgICAgZ29iYWxfY291bnQ6Y2MuTGFiZWwsXHJcbiAgICAgICAgY3JlYXRyb29tX3ByZWZhYnM6Y2MuUHJlZmFiLFxyXG4gICAgICAgIGpvaW5yb29tX3ByZWZhYnM6Y2MuUHJlZmFiLFxyXG4gICAgfSxcclxuXHJcbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcclxuXHJcbiAgICBvbkxvYWQgKCkge1xyXG4gICAgICAgdGhpcy5uaWNrbmFtZV9sYWJlbCA9IG15Z2xvYmFsLnBsYXllckRhdGEubmlja05hbWVcclxuICAgICAgIHRoaXMuZ29iYWxfY291bnQuc3RyaW5nID0gXCI6XCIgKyBteWdsb2JhbC5wbGF5ZXJEYXRhLmdvYmFsX2NvdW50XHJcbiAgICAgfSxcclxuXHJcbiAgICBzdGFydCAoKSB7XHJcblxyXG4gICAgfSxcclxuXHJcbiAgICAvLyB1cGRhdGUgKGR0KSB7fSxcclxuXHJcbiAgICBvbkJ1dHRvbkNsaWNrKGV2ZW50LGN1c3RvbURhdGEpe1xyXG4gICAgICAgIHN3aXRjaChjdXN0b21EYXRhKXtcclxuICAgICAgICAgICAgY2FzZSBcImNyZWF0ZV9yb29tXCI6XHJcbiAgICAgICAgICAgICAgICB2YXIgY3JlYXRvcl9Sb29tID0gY2MuaW5zdGFudGlhdGUodGhpcy5jcmVhdHJvb21fcHJlZmFicylcclxuICAgICAgICAgICAgICAgIGNyZWF0b3JfUm9vbS5wYXJlbnQgPSB0aGlzLm5vZGUgXHJcbiAgICAgICAgICAgICAgICBjcmVhdG9yX1Jvb20uekluZGV4ID0gMTAwXHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBjYXNlIFwiam9pbl9yb29tXCI6XHJcbiAgICAgICAgICAgICAgICB2YXIgam9pbl9Sb29tID0gY2MuaW5zdGFudGlhdGUodGhpcy5qb2lucm9vbV9wcmVmYWJzKVxyXG4gICAgICAgICAgICAgICAgam9pbl9Sb29tLnBhcmVudCA9IHRoaXMubm9kZSBcclxuICAgICAgICAgICAgICAgIGpvaW5fUm9vbS56SW5kZXggPSAxMDBcclxuICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgIH1cclxuICAgIH1cclxufSk7XHJcbiJdfQ==