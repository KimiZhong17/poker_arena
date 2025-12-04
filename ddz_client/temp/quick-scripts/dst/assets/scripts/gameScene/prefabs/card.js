
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/gameScene/prefabs/card.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2afe8rz92BOl7CbQfKSCoLh', 'card');
// scripts/gameScene/prefabs/card.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    cards_sprite_atlas: cc.SpriteAtlas
  },
  onLoad: function onLoad() {
    this.flag = false;
    this.offset_y = 20;
    this.node.on("reset_card_flag", function (event) {
      if (this, flag == true) {
        this, flag = false;
        this.node.y -= this.offset_y;
      }
    }.bind(this));

    // this.node.on("chu_card_succ",function(event){
    //    var chu_card_list = event
    //    for(var i=0;i<chu_card_list.length;i++){
    //     if(chu_card_list[i].card_id==this.card_id){
    //         //this.runToCenter(chu_card_list[i])
    //         //this.node.destory()
    //     }
    //    }
    // }.bind(this))
  },
  runToCenter: function runToCenter() {
    //移动到屏幕中间，并带一个牌缩小的效果
  },
  start: function start() {},
  init_data: function init_data(data) {},
  // update (dt) {},
  setTouchEvent: function setTouchEvent() {
    if (this.accountid == _mygolbal["default"].playerData.accountID) {
      this.node.on(cc.Node.EventType.TOUCH_START, function (event) {
        var gameScene_node = this.node.parent;
        var room_state = gameScene_node.getComponent("gameScene").roomstate;
        if (room_state == RoomState.ROOM_PLAYING) {
          console.log("TOUCH_START id:" + this.card_id);
          if (this.flag == false) {
            this.flag = true;
            this.node.y += this.offset_y;
            //通知gameui层选定的牌
            var carddata = {
              "cardid": this.card_id,
              "card_data": this.card_data
            };
            gameScene_node.emit("choose_card_event", carddata);
          } else {
            this.flag = false;
            this.node.y -= this.offset_y;
            //通知gameUI取消了那张牌
            gameScene_node.emit("unchoose_card_event", this.card_id);
          }
        }
      }.bind(this));
    }
  },
  showCards: function showCards(card, accountid) {
    //card.index是服务器生成card给对象设置的一副牌里唯一id
    this.card_id = card.index;
    //传入参数 card={"value":5,"shape":1,"index":20}
    this.card_data = card;
    if (accountid) {
      this.accountid = accountid; //标识card属于的玩家
    }

    //this.node.getComponent(cc.Sprite).spriteFrame = 
    //服务器定义牌的表示
    // const cardvalue = {
    //     "A": 12,
    //     "2": 13,
    //     "3": 1,
    //     "4": 2,
    //     "5": 3,
    //     "6": 4,
    //     "7": 5,
    //     "8": 6,
    //     "9": 7,
    //     "10": 8,
    //     "J": 9,
    //     "Q": 10,
    //     "K": 11,
    // }

    //服务器返回的是key,value对应的是资源的编号
    var CardValue = {
      "12": 1,
      "13": 2,
      "1": 3,
      "2": 4,
      "3": 5,
      "4": 6,
      "5": 7,
      "6": 8,
      "7": 9,
      "8": 10,
      "9": 11,
      "10": 12,
      "11": 13
    };

    // 黑桃：spade
    // 红桃：heart
    // 梅花：club
    // 方片：diamond
    // const CardShape = {
    //     "S": 1,
    //     "H": 2,
    //     "C": 3,
    //     "D": 4,
    // };
    var cardShpae = {
      "1": 3,
      "2": 2,
      "3": 1,
      "4": 0
    };
    var Kings = {
      "14": 54,
      "15": 53
    };
    var spriteKey = '';
    if (card.shape) {
      spriteKey = 'card_' + (cardShpae[card.shape] * 13 + CardValue[card.value]);
    } else {
      spriteKey = 'card_' + Kings[card.king];
    }

    // console.log("spriteKey"+spriteKey)
    this.node.getComponent(cc.Sprite).spriteFrame = this.cards_sprite_atlas.getSpriteFrame(spriteKey);
    this.setTouchEvent();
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVNjZW5lXFxwcmVmYWJzXFxjYXJkLmpzIl0sIm5hbWVzIjpbIl9teWdvbGJhbCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwib2JqIiwiX19lc01vZHVsZSIsImNjIiwiQ2xhc3MiLCJDb21wb25lbnQiLCJwcm9wZXJ0aWVzIiwiY2FyZHNfc3ByaXRlX2F0bGFzIiwiU3ByaXRlQXRsYXMiLCJvbkxvYWQiLCJmbGFnIiwib2Zmc2V0X3kiLCJub2RlIiwib24iLCJldmVudCIsInkiLCJiaW5kIiwicnVuVG9DZW50ZXIiLCJzdGFydCIsImluaXRfZGF0YSIsImRhdGEiLCJzZXRUb3VjaEV2ZW50IiwiYWNjb3VudGlkIiwibXlnbG9iYWwiLCJwbGF5ZXJEYXRhIiwiYWNjb3VudElEIiwiTm9kZSIsIkV2ZW50VHlwZSIsIlRPVUNIX1NUQVJUIiwiZ2FtZVNjZW5lX25vZGUiLCJwYXJlbnQiLCJyb29tX3N0YXRlIiwiZ2V0Q29tcG9uZW50Iiwicm9vbXN0YXRlIiwiUm9vbVN0YXRlIiwiUk9PTV9QTEFZSU5HIiwiY29uc29sZSIsImxvZyIsImNhcmRfaWQiLCJjYXJkZGF0YSIsImNhcmRfZGF0YSIsImVtaXQiLCJzaG93Q2FyZHMiLCJjYXJkIiwiaW5kZXgiLCJDYXJkVmFsdWUiLCJjYXJkU2hwYWUiLCJLaW5ncyIsInNwcml0ZUtleSIsInNoYXBlIiwidmFsdWUiLCJraW5nIiwiU3ByaXRlIiwic3ByaXRlRnJhbWUiLCJnZXRTcHJpdGVGcmFtZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxTQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFBd0MsU0FBQUQsdUJBQUFFLEdBQUEsV0FBQUEsR0FBQSxJQUFBQSxHQUFBLENBQUFDLFVBQUEsR0FBQUQsR0FBQSxnQkFBQUEsR0FBQTtBQUV4Q0UsRUFBRSxDQUFDQyxLQUFLLENBQUM7RUFDTCxXQUFTRCxFQUFFLENBQUNFLFNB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M0IsYUFBYSxFQUFFO0VBQ3hCO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbXlnbG9iYWwgZnJvbSBcIi4uLy4uL215Z29sYmFsLmpzXCJcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgY2FyZHNfc3ByaXRlX2F0bGFzOiBjYy5TcHJpdGVBdGxhcyxcclxuICAgICBcclxuICAgIH0sXHJcblxyXG4gICAgb25Mb2FkICgpIHtcclxuICAgICAgICB0aGlzLmZsYWcgPSBmYWxzZVxyXG4gICAgICAgIHRoaXMub2Zmc2V0X3kgPSAyMFxyXG4gICAgICAgIFxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcInJlc2V0X2NhcmRfZmxhZ1wiLGZ1bmN0aW9uKGV2ZW50KXtcclxuICAgICAgICAgICAgaWYodGhpcyxmbGFnPT10cnVlKXtcclxuICAgICAgICAgICAgICAgIHRoaXMsZmxhZyA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUueSAtPSB0aGlzLm9mZnNldF95XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIC8vIHRoaXMubm9kZS5vbihcImNodV9jYXJkX3N1Y2NcIixmdW5jdGlvbihldmVudCl7XHJcbiAgICAgICAgLy8gICAgdmFyIGNodV9jYXJkX2xpc3QgPSBldmVudFxyXG4gICAgICAgIC8vICAgIGZvcih2YXIgaT0wO2k8Y2h1X2NhcmRfbGlzdC5sZW5ndGg7aSsrKXtcclxuICAgICAgICAvLyAgICAgaWYoY2h1X2NhcmRfbGlzdFtpXS5jYXJkX2lkPT10aGlzLmNhcmRfaWQpe1xyXG4gICAgICAgIC8vICAgICAgICAgLy90aGlzLnJ1blRvQ2VudGVyKGNodV9jYXJkX2xpc3RbaV0pXHJcbiAgICAgICAgLy8gICAgICAgICAvL3RoaXMubm9kZS5kZXN0b3J5KClcclxuICAgICAgICAvLyAgICAgfVxyXG4gICAgICAgIC8vICAgIH1cclxuICAgICAgICAvLyB9LmJpbmQodGhpcykpXHJcbiAgICB9LFxyXG5cclxuICAgIHJ1blRvQ2VudGVyKCl7XHJcbiAgICAgICAgLy/np7vliqjliLDlsY/luZXkuK3pl7TvvIzlubbluKbkuIDkuKrniYznvKnlsI/nmoTmlYjmnpxcclxuICAgIH0sXHJcbiAgICBzdGFydCAoKSB7XHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBpbml0X2RhdGEoZGF0YSl7XHJcblxyXG4gICAgfSxcclxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9LFxyXG4gICAgc2V0VG91Y2hFdmVudCgpe1xyXG4gICAgICAgIGlmKHRoaXMuYWNjb3VudGlkPT1teWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRCl7XHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9TVEFSVCxmdW5jdGlvbihldmVudCl7XHJcbiAgICAgICAgICAgICAgICB2YXIgZ2FtZVNjZW5lX25vZGUgPSB0aGlzLm5vZGUucGFyZW50ICBcclxuICAgICAgICAgICAgICAgIHZhciByb29tX3N0YXRlID0gZ2FtZVNjZW5lX25vZGUuZ2V0Q29tcG9uZW50KFwiZ2FtZVNjZW5lXCIpLnJvb21zdGF0ZVxyXG4gICAgICAgICAgICAgICAgaWYocm9vbV9zdGF0ZT09Um9vbVN0YXRlLlJPT01fUExBWUlORyl7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJUT1VDSF9TVEFSVCBpZDpcIit0aGlzLmNhcmRfaWQpXHJcbiAgICAgICAgICAgICAgICAgICAgaWYodGhpcy5mbGFnPT1mYWxzZSl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZmxhZyA9IHRydWVcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5ub2RlLnkgKz0gdGhpcy5vZmZzZXRfeVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvL+mAmuefpWdhbWV1aeWxgumAieWumueahOeJjFxyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FyZGRhdGEgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcImNhcmRpZFwiOnRoaXMuY2FyZF9pZCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiY2FyZF9kYXRhXCI6dGhpcy5jYXJkX2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZ2FtZVNjZW5lX25vZGUuZW1pdChcImNob29zZV9jYXJkX2V2ZW50XCIsY2FyZGRhdGEpXHJcbiAgICAgICAgICAgICAgICAgICAgfWVsc2V7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZmxhZz1mYWxzZVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLm5vZGUueSAtPSB0aGlzLm9mZnNldF95XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8v6YCa55+lZ2FtZVVJ5Y+W5raI5LqG6YKj5byg54mMXHJcbiAgICAgICAgICAgICAgICAgICAgICAgZ2FtZVNjZW5lX25vZGUuZW1pdChcInVuY2hvb3NlX2NhcmRfZXZlbnRcIix0aGlzLmNhcmRfaWQpXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICB9LmJpbmQodGhpcykpXHJcbiAgICAgICAgfVxyXG4gICAgICAgXHJcbiAgICB9LFxyXG4gICAgc2hvd0NhcmRzKGNhcmQsYWNjb3VudGlkKXtcclxuICAgICAgICAvL2NhcmQuaW5kZXjmmK/mnI3liqHlmajnlJ/miJBjYXJk57uZ5a+56LGh6K6+572u55qE5LiA5Ymv54mM6YeM5ZSv5LiAaWRcclxuICAgICAgICB0aGlzLmNhcmRfaWQgPSBjYXJkLmluZGV4XHJcbiAgICAgICAgLy/kvKDlhaXlj4LmlbAgY2FyZD17XCJ2YWx1ZVwiOjUsXCJzaGFwZVwiOjEsXCJpbmRleFwiOjIwfVxyXG4gICAgICAgIHRoaXMuY2FyZF9kYXRhID0gY2FyZFxyXG4gICAgICAgIGlmKGFjY291bnRpZCl7XHJcbiAgICAgICAgICAgIHRoaXMuYWNjb3VudGlkID0gYWNjb3VudGlkIC8v5qCH6K+GY2FyZOWxnuS6jueahOeOqeWutlxyXG4gICAgICAgIH1cclxuICAgICAgIFxyXG4gICAgICAgIC8vdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gXHJcbiAgICAgICAgLy/mnI3liqHlmajlrprkuYnniYznmoTooajnpLpcclxuICAgICAgICAvLyBjb25zdCBjYXJkdmFsdWUgPSB7XHJcbiAgICAgICAgLy8gICAgIFwiQVwiOiAxMixcclxuICAgICAgICAvLyAgICAgXCIyXCI6IDEzLFxyXG4gICAgICAgIC8vICAgICBcIjNcIjogMSxcclxuICAgICAgICAvLyAgICAgXCI0XCI6IDIsXHJcbiAgICAgICAgLy8gICAgIFwiNVwiOiAzLFxyXG4gICAgICAgIC8vICAgICBcIjZcIjogNCxcclxuICAgICAgICAvLyAgICAgXCI3XCI6IDUsXHJcbiAgICAgICAgLy8gICAgIFwiOFwiOiA2LFxyXG4gICAgICAgIC8vICAgICBcIjlcIjogNyxcclxuICAgICAgICAvLyAgICAgXCIxMFwiOiA4LFxyXG4gICAgICAgIC8vICAgICBcIkpcIjogOSxcclxuICAgICAgICAvLyAgICAgXCJRXCI6IDEwLFxyXG4gICAgICAgIC8vICAgICBcIktcIjogMTEsXHJcbiAgICAgICAgLy8gfVxyXG4gICAgICAgIFxyXG4gICAgICAgXHJcbiAgICAgICAgLy/mnI3liqHlmajov5Tlm57nmoTmmK9rZXksdmFsdWXlr7nlupTnmoTmmK/otYTmupDnmoTnvJblj7dcclxuICAgICAgICBjb25zdCBDYXJkVmFsdWUgPSB7XHJcbiAgICAgICAgICAgIFwiMTJcIjogMSxcclxuICAgICAgICAgICAgXCIxM1wiOiAyLFxyXG4gICAgICAgICAgICBcIjFcIjogMyxcclxuICAgICAgICAgICAgXCIyXCI6IDQsXHJcbiAgICAgICAgICAgIFwiM1wiOiA1LFxyXG4gICAgICAgICAgICBcIjRcIjogNixcclxuICAgICAgICAgICAgXCI1XCI6IDcsXHJcbiAgICAgICAgICAgIFwiNlwiOiA4LFxyXG4gICAgICAgICAgICBcIjdcIjogOSxcclxuICAgICAgICAgICAgXCI4XCI6IDEwLFxyXG4gICAgICAgICAgICBcIjlcIjogMTEsXHJcbiAgICAgICAgICAgIFwiMTBcIjogMTIsXHJcbiAgICAgICAgICAgIFwiMTFcIjogMTNcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICAvLyDpu5HmoYPvvJpzcGFkZVxyXG4gICAgICAgIC8vIOe6ouahg++8mmhlYXJ0XHJcbiAgICAgICAgLy8g5qKF6Iqx77yaY2x1YlxyXG4gICAgICAgIC8vIOaWueeJh++8mmRpYW1vbmRcclxuICAgICAgICAvLyBjb25zdCBDYXJkU2hhcGUgPSB7XHJcbiAgICAgICAgLy8gICAgIFwiU1wiOiAxLFxyXG4gICAgICAgIC8vICAgICBcIkhcIjogMixcclxuICAgICAgICAvLyAgICAgXCJDXCI6IDMsXHJcbiAgICAgICAgLy8gICAgIFwiRFwiOiA0LFxyXG4gICAgICAgIC8vIH07XHJcbiAgICAgICAgY29uc3QgY2FyZFNocGFlID0ge1xyXG4gICAgICAgICAgICBcIjFcIjogMyxcclxuICAgICAgICAgICAgXCIyXCI6IDIsXHJcbiAgICAgICAgICAgIFwiM1wiOiAxLFxyXG4gICAgICAgICAgICBcIjRcIjogMFxyXG4gICAgICAgIH07XHJcbiAgICAgICAgY29uc3QgS2luZ3MgPSB7XHJcbiAgICAgICAgICAgIFwiMTRcIjogNTQsXHJcbiAgICAgICAgICAgIFwiMTVcIjogNTNcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICB2YXIgc3ByaXRlS2V5ID0gJyc7XHJcbiAgICAgICAgaWYgKGNhcmQuc2hhcGUpe1xyXG4gICAgICAgICAgICBzcHJpdGVLZXkgPSAnY2FyZF8nICsgKGNhcmRTaHBhZVtjYXJkLnNoYXBlXSAqIDEzICsgQ2FyZFZhbHVlW2NhcmQudmFsdWVdKTtcclxuXHJcbiAgICAgICAgfWVsc2Uge1xyXG4gICAgICAgICAgICBzcHJpdGVLZXkgPSAnY2FyZF8nICsgS2luZ3NbY2FyZC5raW5nXTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgLy8gY29uc29sZS5sb2coXCJzcHJpdGVLZXlcIitzcHJpdGVLZXkpXHJcbiAgICAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gdGhpcy5jYXJkc19zcHJpdGVfYXRsYXMuZ2V0U3ByaXRlRnJhbWUoc3ByaXRlS2V5KVxyXG4gICAgICAgIHRoaXMuc2V0VG91Y2hFdmVudCgpXHJcbiAgICB9XHJcbn0pO1xyXG5cclxuXHJcbiJdfQ==