
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/gameScene/gameScene.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'cf22aez0/xDaaC1kRqxn/pw', 'gameScene');
// scripts/gameScene/gameScene.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    di_label: cc.Label,
    beishu_label: cc.Label,
    roomid_label: cc.Label,
    player_node_prefabs: cc.Prefab,
    //绑定玩家座位,下面有3个子节点
    players_seat_pos: cc.Node
  },
  //本局结束，做状态清除
  gameEnd: function gameEnd() {},
  onLoad: function onLoad() {
    this.playerNodeList = [];
    this.di_label.string = "底:" + _mygolbal["default"].playerData.bottom;
    this.beishu_label.string = "倍数:" + _mygolbal["default"].playerData.rate;
    this.roomstate = RoomState.ROOM_INVALID;
    //监听，给其他玩家发牌(内部事件)
    this.node.on("pushcard_other_event", function () {
      console.log("gamescene pushcard_other_event");
      for (var i = 0; i < this.playerNodeList.length; i++) {
        var node = this.playerNodeList[i];
        if (node) {
          //给playernode节点发送事件
          node.emit("push_card_event");
        }
      }
    }.bind(this));

    //监听房间状态改变事件
    _mygolbal["default"].socket.onRoomChangeState(function (data) {
      //回调的函数参数是进入房间用户消息
      console.log("onRoomChangeState:" + data);
      this.roomstate = data;
    }.bind(this));
    //
    this.node.on("canrob_event", function (event) {
      console.log("gamescene canrob_event:" + event);
      //通知给playernode子节点
      for (var i = 0; i < this.playerNodeList.length; i++) {
        var node = this.playerNodeList[i];
        if (node) {
          //给playernode节点发送事件
          node.emit("playernode_canrob_event", event);
        }
      }
    }.bind(this));
    this.node.on("choose_card_event", function (event) {
      console.log("--------choose_card_event-----------");
      var gameui_node = this.node.getChildByName("gameingUI");
      if (gameui_node == null) {
        console.log("get childer name gameingUI");
        return;
      }
      gameui_node.emit("choose_card_event", event);
    }.bind(this));
    this.node.on("unchoose_card_event", function (event) {
      console.log("--------unchoose_card_event-----------");
      var gameui_node = this.node.getChildByName("gameingUI");
      if (gameui_node == null) {
        console.log("get childer name gameingUI");
        return;
      }
      gameui_node.emit("unchoose_card_event", event);
    }.bind(this));
    //监听给玩家添加三张底牌
    // this.node.on("add_three_card",function(event){
    //     console.log("add_three_card:"+event)
    //     for(var i=0;i<this.playerNodeList.length;i++){
    //         var node = this.playerNodeList[i]
    //         if(node){
    //             //给playernode节点发送事件
    //             node.emit("playernode_add_three_card",event)
    //         }
    //     }
    // }.bind(this))

    _mygolbal["default"].socket.request_enter_room({}, function (err, result) {
      console.log("enter_room_resp" + JSON.stringify(result));
      if (err != 0) {
        console.log("enter_room_resp err:" + err);
      } else {
        //enter_room成功
        //notify ={"seatid":1,"playerdata":[{"accountid":"2117836","nick_name":"tiny543","avatarUrl":"http://xxx","goldcount":1000}]}
        var seatid = result.seatindex; //自己在房间里的seatid
        this.playerdata_list_pos = []; //3个用户创建一个空用户列表
        this.setPlayerSeatPos(seatid);
        var playerdata_list = result.playerdata;
        var roomid = result.roomid;
        this.roomid_label.string = "房间号:" + roomid;
        _mygolbal["default"].playerData.housemanageid = result.housemanageid;
        for (var i = 0; i < playerdata_list.length; i++) {
          //consol.log("this----"+this)
          this.addPlayerNode(playerdata_list[i]);
        }
        if (isopen_sound) {
          cc.audioEngine.stopAll();
          cc.audioEngine.play(cc.url.raw("resources/sound/bg.mp3"), true);
        }
      }
      var gamebefore_node = this.node.getChildByName("gamebeforeUI");
      gamebefore_node.emit("init");
    }.bind(this));

    //在进入房间后，注册其他玩家进入房间的事件
    _mygolbal["default"].socket.onPlayerJoinRoom(function (join_playerdata) {
      //回调的函数参数是进入房间用户消息
      console.log("onPlayerJoinRoom:" + JSON.stringify(join_playerdata));
      this.addPlayerNode(join_playerdata);
    }.bind(this));

    //回调参数是发送准备消息的accountid
    _mygolbal["default"].socket.onPlayerReady(function (data) {
      console.log("-------onPlayerReady:" + data);
      for (var i = 0; i < this.playerNodeList.length; i++) {
        var node = this.playerNodeList[i];
        if (node) {
          node.emit("player_ready_notify", data);
        }
      }
    }.bind(this));
    _mygolbal["default"].socket.onGameStart(function () {
      for (var i = 0; i < this.playerNodeList.length; i++) {
        var node = this.playerNodeList[i];
        if (node) {
          node.emit("gamestart_event");
        }
      }

      //隐藏gamebeforeUI节点
      var gamebeforeUI = this.node.getChildByName("gamebeforeUI");
      if (gamebeforeUI) {
        gamebeforeUI.active = false;
      }
    }.bind(this));

    //监听服务器玩家抢地主消息
    _mygolbal["default"].socket.onRobState(function (event) {
      console.log("-----onRobState" + JSON.stringify(event));
      //onRobState{"accountid":"2162866","state":1}
      for (var i = 0; i < this.playerNodeList.length; i++) {
        var node = this.playerNodeList[i];
        if (node) {
          //给playernode节点发送事件
          node.emit("playernode_rob_state_event", event);
        }
      }
    }.bind(this));

    //注册监听服务器确定地主消息
    _mygolbal["default"].socket.onChangeMaster(function (event) {
      console.log("onChangeMaster" + event);
      //保存一下地主id
      _mygolbal["default"].playerData.master_accountid = event;
      for (var i = 0; i < this.playerNodeList.length; i++) {
        var node = this.playerNodeList[i];
        if (node) {
          //给playernode节点发送事件
          node.emit("playernode_changemaster_event", event);
        }
      }
    }.bind(this));

    //注册监听服务器显示底牌消息
    _mygolbal["default"].socket.onShowBottomCard(function (event) {
      console.log("onShowBottomCard---------" + event);
      var gameui_node = this.node.getChildByName("gameingUI");
      if (gameui_node == null) {
        console.log("get childer name gameingUI");
        return;
      }
      gameui_node.emit("show_bottom_card_event", event);
    }.bind(this));
  },
  //seat_index自己在房间的位置id
  setPlayerSeatPos: function setPlayerSeatPos(seat_index) {
    if (seat_index < 1 || seat_index > 3) {
      console.log("seat_index error" + seat_index);
      return;
    }
    console.log("setPlayerSeatPos seat_index:" + seat_index);

    //界面位置转化成逻辑位置
    switch (seat_index) {
      case 1:
        this.playerdata_list_pos[1] = 0;
        this.playerdata_list_pos[2] = 1;
        this.playerdata_list_pos[3] = 2;
        break;
      case 2:
        this.playerdata_list_pos[2] = 0;
        this.playerdata_list_pos[3] = 1;
        this.playerdata_list_pos[1] = 2;
        break;
      case 3:
        this.playerdata_list_pos[3] = 0;
        this.playerdata_list_pos[1] = 1;
        this.playerdata_list_pos[2] = 2;
        break;
      default:
        break;
    }
  },
  addPlayerNode: function addPlayerNode(player_data) {
    var playernode_inst = cc.instantiate(this.player_node_prefabs);
    playernode_inst.parent = this.node;
    //创建的节点存储在gamescene的列表中
    this.playerNodeList.push(playernode_inst);

    //玩家在room里的位置索引(逻辑位置)
    var index = this.playerdata_list_pos[player_data.seatindex];
    console.log("index " + player_data.seatindex + " " + index);
    playernode_inst.position = this.players_seat_pos.children[index].position;
    playernode_inst.getComponent("player_node").init_data(player_data, index);
  },
  start: function start() {},
  /*
   //通过accountid获取用户出牌放在gamescend的位置 
   做法：先放3个节点在gameacene的场景中cardsoutzone(012)
         
  */
  getUserOutCardPosByAccount: function getUserOutCardPosByAccount(accountid) {
    console.log("getUserOutCardPosByAccount accountid:" + accountid);
    for (var i = 0; i < this.playerNodeList.length; i++) {
      var node = this.playerNodeList[i];
      if (node) {
        //获取节点绑定的组件
        var node_script = node.getComponent("player_node");
        //如果accountid和player_node节点绑定的accountid相同
        //接获取player_node的子节点
        if (node_script.accountid === accountid) {
          var seat_node = this.players_seat_pos.children[node_script.seat_index];
          var index_name = "cardsoutzone" + node_script.seat_index;
          //console.log("getUserOutCardPosByAccount index_name:"+index_name)
          var out_card_node = seat_node.getChildByName(index_name);
          //console.log("OutZone:"+ out_card_node.name)
          return out_card_node;
        }
      }
    }
    return null;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVNjZW5lXFxnYW1lU2NlbmUuanMiXSwibmFtZXMiOlsiX215Z29sYmFsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJkaV9sYWJlbCIsIkxhYmVsIiwiYmVpc2h1X2xhYmVsIiwicm9vbWlkX2xhYmVsIiwicGxheWVyX25vZGVfcHJlZmFicyIsIlByZWZhYiIsInBsYXllcnNfc2VhdF9wb3MiLCJOb2RlIiwiZ2FtZUVuZCIsIm9uTG9hZCIsInBsYXllck5vZGVMaXN0Iiwic3RyaW5nIiwibXlnbG9iYWwiLCJwbGF5ZXJEYXRhIiwiYm90dG9tIiwicmF0ZSIsInJvb21zdGF0ZSIsIlJvb21TdGF0ZSIsIlJPT01fSU5WQUxJRCIsIm5vZGUiLCJvbiIsImNvbnNvbGUiLCJsb2ciLCJpIiwibGVuZ3RoIiwiZW1pdCIsImJpbmQiLCJzb2NrZXQiLCJvblJvb21DaGFuZ2VTdGF0ZSIsImRhdGEiLCJldmVudCIsImdhbWV1aV9ub2RlIiwiZ2V0Q2hpbGRCeU5hbWUiLCJyZXF1ZXN0X2VudGVyX3Jvb20iLCJlcnIiLCJyZXN1bHQiLCJKU09OIiwic3RyaW5naWZ5Iiwic2VhdGlkIiwic2VhdGluZGV4IiwicGxheWVyZGF0YV9saXN0X3BvcyIsInNldFBsYXllclNlYXRQb3MiLCJwbGF5ZXJkYXRhX2xpc3QiLCJwbGF5ZXJkYXRhIiwicm9vbWlkIiwiaG91c2VtYW5hZ2VpZCIsImFkZFBsYXllck5vZGUiLCJpc29wZW5fc291bmQiLCJhdWRpb0VuZ2luZSIsInN0b3BBbGwiLCJwbGF5IiwidXJsIiwicmF3IiwiZ2FtZWJlZm9yZV9ub2RlIiwib25QbGF5ZXJKb2luUm9vbSIsImpvaW5fcGxheWVyZGF0YSIsIm9uUGxheWVyUmVhZHkiLCJvbkdhbWVTdGFydCIsImdhbWViZWZvcmVVSSIsImFjdGl2ZSIsIm9uUm9iU3RhdGUiLCJvbkNoYW5nZU1hc3RlciIsIm1hc3Rlcl9hY2NvdW50aWQiLCJvblNob3dCb3R0b21DYXJkIiwic2VhdF9pbmRleCIsInBsYXllcl9kYXRhIiwicGxheWVybm9kZV9pbnN0IiwiaW5zdGFudGlhdGUiLCJwYXJlbnQiLCJwdXNoIiwiaW5kZXgiLCJwb3NpdGlvbiIsImNoaWxkcmVuIiwiZ2V0Q29tcG9uZW50IiwiaW5pdF9kYXRhIiwic3RhcnQiLCJnZXRVc2VyT3V0Q2FyZFBvc0J5QWNjb3VudCIsImFjY291bnRpZCIsIm5vZGVfc2NyaXB0Iiwic2VhdF9ub2RlIiwiaW5kZXhfbmFtZSIsIm91dF9jYXJkX25vZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsU0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQXdDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsZ0JBQUFBLEdBQUE7QUFFeENFLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDUkMsUUFBUSxFQUFDSixFQUFFLENBQUNLLEtBQUs7SUFDakJDLFlBQVksRUFBQ04sRUFBRSxDQUFDSyxLQUFLO0lBQ3JCRSxZQUFZLEVBQUNQLEVBQUUsQ0FBQ0ssS0FBSztJQUNyQkcsbUJBQW1CLEVBQUNSLEVBQUUsQ0FBQ1MsTUFBTTtJQUM3QjtJQUNBQyxnQkFBZ0IsRUFBQ1YsRUFBRSxDQUFDVztFQUV4QixDQUFDO0VBQ0Q7RUFDQUMsT0FBTyxXQUFBQSxRQUFBLEVBQUUsQ0FFVCxDQUFDO0VBQ0RDLE1BQU0sV0FBQUEsT0FBQSxFQUFJO0lBQ04sSUFBSSxDQUFDQyxjQUFjLEdBQUcsRUFBRTtJQUN4QixJQUFJLENBQUNWLFFBQVEsQ0FBQ1csTUFBTSxHQUFHLElBQUksR0FBSUMsb0JBQVEsQ0FBQ0MsVUFBVSxDQUFDQyxNQUFNO0lBQ3pELElBQUksQ0FBQ1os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b3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG15Z2xvYmFsIGZyb20gXCIuLi8uLi9teWdvbGJhbC5qc1wiXHJcblxyXG5jYy5DbGFzcyh7XHJcbiAgICBleHRlbmRzOiBjYy5Db21wb25lbnQsXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIGRpX2xhYmVsOmNjLkxhYmVsLFxyXG4gICAgICAgIGJlaXNodV9sYWJlbDpjYy5MYWJlbCxcclxuICAgICAgICByb29taWRfbGFiZWw6Y2MuTGFiZWwsXHJcbiAgICAgICAgcGxheWVyX25vZGVfcHJlZmFiczpjYy5QcmVmYWIsXHJcbiAgICAgICAgLy/nu5HlrprnjqnlrrbluqfkvY0s5LiL6Z2i5pyJM+S4quWtkOiKgueCuVxyXG4gICAgICAgIHBsYXllcnNfc2VhdF9wb3M6Y2MuTm9kZSxcclxuXHJcbiAgICB9LFxyXG4gICAgLy/mnKzlsYDnu5PmnZ/vvIzlgZrnirbmgIHmuIXpmaRcclxuICAgIGdhbWVFbmQoKXtcclxuXHJcbiAgICB9LFxyXG4gICAgb25Mb2FkICgpIHtcclxuICAgICAgICB0aGlzLnBsYXllck5vZGVMaXN0ID0gW11cclxuICAgICAgICB0aGlzLmRpX2xhYmVsLnN0cmluZyA9IFwi5bqVOlwiICsgIG15Z2xvYmFsLnBsYXllckRhdGEuYm90dG9tXHJcbiAgICAgICAgdGhpcy5iZWlzaHVfbGFiZWwuc3RyaW5nID0gXCLlgI3mlbA6XCIgKyBteWdsb2JhbC5wbGF5ZXJEYXRhLnJhdGVcclxuICAgICAgICB0aGlzLnJvb21zdGF0ZSA9IFJvb21TdGF0ZS5ST09NX0lOVkFMSURcclxuICAgICAgICAvL+ebkeWQrO+8jOe7meWFtuS7lueOqeWutuWPkeeJjCjlhoXpg6jkuovku7YpXHJcbiAgICAgICAgdGhpcy5ub2RlLm9uKFwicHVzaGNhcmRfb3RoZXJfZXZlbnRcIixmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcImdhbWVzY2VuZSBwdXNoY2FyZF9vdGhlcl9ldmVudFwiKVxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMucGxheWVyTm9kZUxpc3QubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgICAgICAgICAgdmFyIG5vZGUgPSB0aGlzLnBsYXllck5vZGVMaXN0W2ldXHJcbiAgICAgICAgICAgICAgICAgICAgaWYobm9kZSl7XHJcbiAgICAgICAgICAgICAgICAgICAgLy/nu5lwbGF5ZXJub2Rl6IqC54K55Y+R6YCB5LqL5Lu2XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUuZW1pdChcInB1c2hfY2FyZF9ldmVudFwiKVxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgLy/nm5HlkKzmiL/pl7TnirbmgIHmlLnlj5jkuovku7ZcclxuICAgICAgICBteWdsb2JhbC5zb2NrZXQub25Sb29tQ2hhbmdlU3RhdGUoZnVuY3Rpb24oZGF0YSl7XHJcbiAgICAgICAgICAgIC8v5Zue6LCD55qE5Ye95pWw5Y+C5pWw5piv6L+b5YWl5oi/6Ze055So5oi35raI5oGvXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwib25Sb29tQ2hhbmdlU3RhdGU6XCIrZGF0YSlcclxuICAgICAgICAgICAgdGhpcy5yb29tc3RhdGUgPSBkYXRhXHJcbiAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG4gICAgICAgIC8vXHJcbiAgICAgICAgdGhpcy5ub2RlLm9uKFwiY2Fucm9iX2V2ZW50XCIsZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcImdhbWVzY2VuZSBjYW5yb2JfZXZlbnQ6XCIrZXZlbnQpXHJcbiAgICAgICAgICAgIC8v6YCa55+l57uZcGxheWVybm9kZeWtkOiKgueCuVxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMucGxheWVyTm9kZUxpc3QubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgICAgICB2YXIgbm9kZSA9IHRoaXMucGxheWVyTm9kZUxpc3RbaV1cclxuICAgICAgICAgICAgICAgIGlmKG5vZGUpe1xyXG4gICAgICAgICAgICAgICAgICAgIC8v57uZcGxheWVybm9kZeiKgueCueWPkemAgeS6i+S7tlxyXG4gICAgICAgICAgICAgICAgICAgIG5vZGUuZW1pdChcInBsYXllcm5vZGVfY2Fucm9iX2V2ZW50XCIsZXZlbnQpXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcImNob29zZV9jYXJkX2V2ZW50XCIsZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tY2hvb3NlX2NhcmRfZXZlbnQtLS0tLS0tLS0tLVwiKVxyXG4gICAgICAgICAgICB2YXIgZ2FtZXVpX25vZGUgPSAgdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiZ2FtZWluZ1VJXCIpXHJcbiAgICAgICAgICAgIGlmKGdhbWV1aV9ub2RlPT1udWxsKXtcclxuICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJnZXQgY2hpbGRlciBuYW1lIGdhbWVpbmdVSVwiKVxyXG4gICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBnYW1ldWlfbm9kZS5lbWl0KFwiY2hvb3NlX2NhcmRfZXZlbnRcIixldmVudClcclxuICAgICAgICAgICBcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcInVuY2hvb3NlX2NhcmRfZXZlbnRcIixmdW5jdGlvbihldmVudCl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS11bmNob29zZV9jYXJkX2V2ZW50LS0tLS0tLS0tLS1cIilcclxuICAgICAgICAgICAgdmFyIGdhbWV1aV9ub2RlID0gIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImdhbWVpbmdVSVwiKVxyXG4gICAgICAgICAgICBpZihnYW1ldWlfbm9kZT09bnVsbCl7XHJcbiAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZ2V0IGNoaWxkZXIgbmFtZSBnYW1laW5nVUlcIilcclxuICAgICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgZ2FtZXVpX25vZGUuZW1pdChcInVuY2hvb3NlX2NhcmRfZXZlbnRcIixldmVudClcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcbiAgICAgICAgLy/nm5HlkKznu5nnjqnlrrbmt7vliqDkuInlvKDlupXniYxcclxuICAgICAgICAvLyB0aGlzLm5vZGUub24oXCJhZGRfdGhyZWVfY2FyZFwiLGZ1bmN0aW9uKGV2ZW50KXtcclxuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coXCJhZGRfdGhyZWVfY2FyZDpcIitldmVudClcclxuICAgICAgICAvLyAgICAgZm9yKHZhciBpPTA7aTx0aGlzLnBsYXllck5vZGVMaXN0Lmxlbmd0aDtpKyspe1xyXG4gICAgICAgIC8vICAgICAgICAgdmFyIG5vZGUgPSB0aGlzLnBsYXllck5vZGVMaXN0W2ldXHJcbiAgICAgICAgLy8gICAgICAgICBpZihub2RlKXtcclxuICAgICAgICAvLyAgICAgICAgICAgICAvL+e7mXBsYXllcm5vZGXoioLngrnlj5HpgIHkuovku7ZcclxuICAgICAgICAvLyAgICAgICAgICAgICBub2RlLmVtaXQoXCJwbGF5ZXJub2RlX2FkZF90aHJlZV9jYXJkXCIsZXZlbnQpXHJcbiAgICAgICAgLy8gICAgICAgICB9XHJcbiAgICAgICAgLy8gICAgIH1cclxuICAgICAgICAvLyB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0X2VudGVyX3Jvb20oe30sZnVuY3Rpb24oZXJyLHJlc3VsdCl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZW50ZXJfcm9vbV9yZXNwXCIrIEpTT04uc3RyaW5naWZ5KHJlc3VsdCkpXHJcbiAgICAgICAgICAgIGlmKGVyciE9MCl7XHJcbiAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZW50ZXJfcm9vbV9yZXNwIGVycjpcIitlcnIpXHJcbiAgICAgICAgICAgIH1lbHNle1xyXG4gICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgLy9lbnRlcl9yb29t5oiQ5YqfXHJcbiAgICAgICAgICAgICAgLy9ub3RpZnkgPXtcInNlYXRpZFwiOjEsXCJwbGF5ZXJkYXRhXCI6W3tcImFjY291bnRpZFwiOlwiMjExNzgzNlwiLFwibmlja19uYW1lXCI6XCJ0aW55NTQzXCIsXCJhdmF0YXJVcmxcIjpcImh0dHA6Ly94eHhcIixcImdvbGRjb3VudFwiOjEwMDB9XX1cclxuICAgICAgICAgICAgICAgIHZhciBzZWF0aWQgPSByZXN1bHQuc2VhdGluZGV4IC8v6Ieq5bex5Zyo5oi/6Ze06YeM55qEc2VhdGlkXHJcbiAgICAgICAgICAgICAgICB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3MgPSBbXSAgLy8z5Liq55So5oi35Yib5bu65LiA5Liq56m655So5oi35YiX6KGoXHJcbiAgICAgICAgICAgICAgICB0aGlzLnNldFBsYXllclNlYXRQb3Moc2VhdGlkKVxyXG5cclxuICAgICAgICAgICAgICAgIHZhciBwbGF5ZXJkYXRhX2xpc3QgPSByZXN1bHQucGxheWVyZGF0YVxyXG4gICAgICAgICAgICAgICAgdmFyIHJvb21pZCA9IHJlc3VsdC5yb29taWRcclxuICAgICAgICAgICAgICAgIHRoaXMucm9vbWlkX2xhYmVsLnN0cmluZyA9IFwi5oi/6Ze05Y+3OlwiICsgcm9vbWlkXHJcbiAgICAgICAgICAgICAgICBteWdsb2JhbC5wbGF5ZXJEYXRhLmhvdXNlbWFuYWdlaWQgPSByZXN1bHQuaG91c2VtYW5hZ2VpZFxyXG4gICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICBmb3IodmFyIGk9MDtpPHBsYXllcmRhdGFfbGlzdC5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgICAgICAvL2NvbnNvbC5sb2coXCJ0aGlzLS0tLVwiK3RoaXMpXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5hZGRQbGF5ZXJOb2RlKHBsYXllcmRhdGFfbGlzdFtpXSlcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBpZihpc29wZW5fc291bmQpe1xyXG4gICAgICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3BBbGwoKVxyXG4gICAgICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC9iZy5tcDNcIiksdHJ1ZSkgXHJcbiAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHZhciBnYW1lYmVmb3JlX25vZGUgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJnYW1lYmVmb3JlVUlcIilcclxuICAgICAgICAgICAgZ2FtZWJlZm9yZV9ub2RlLmVtaXQoXCJpbml0XCIpXHJcbiAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG5cclxuICAgICAgICAvL+WcqOi/m+WFpeaIv+mXtOWQju+8jOazqOWGjOWFtuS7lueOqeWutui/m+WFpeaIv+mXtOeahOS6i+S7tlxyXG4gICAgICAgIG15Z2xvYmFsLnNvY2tldC5vblBsYXllckpvaW5Sb29tKGZ1bmN0aW9uKGpvaW5fcGxheWVyZGF0YSl7XHJcbiAgICAgICAgICAgIC8v5Zue6LCD55qE5Ye95pWw5Y+C5pWw5piv6L+b5YWl5oi/6Ze055So5oi35raI5oGvXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwib25QbGF5ZXJKb2luUm9vbTpcIitKU09OLnN0cmluZ2lmeShqb2luX3BsYXllcmRhdGEpKVxyXG4gICAgICAgICAgICB0aGlzLmFkZFBsYXllck5vZGUoam9pbl9wbGF5ZXJkYXRhKVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuICAgICAgICBcclxuICAgICAgICAvL+Wbnuiwg+WPguaVsOaYr+WPkemAgeWHhuWkh+a2iOaBr+eahGFjY291bnRpZFxyXG4gICAgICAgIG15Z2xvYmFsLnNvY2tldC5vblBsYXllclJlYWR5KGZ1bmN0aW9uKGRhdGEpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS1vblBsYXllclJlYWR5OlwiK2RhdGEpXHJcbiAgICAgICAgICAgIGZvcih2YXIgaT0wO2k8dGhpcy5wbGF5ZXJOb2RlTGlzdC5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgIHZhciBub2RlID0gdGhpcy5wbGF5ZXJOb2RlTGlzdFtpXVxyXG4gICAgICAgICAgICAgICAgaWYobm9kZSl7XHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5lbWl0KFwicGxheWVyX3JlYWR5X25vdGlmeVwiLGRhdGEpXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIG15Z2xvYmFsLnNvY2tldC5vbkdhbWVTdGFydChmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMucGxheWVyTm9kZUxpc3QubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgICAgICB2YXIgbm9kZSA9IHRoaXMucGxheWVyTm9kZUxpc3RbaV1cclxuICAgICAgICAgICAgICAgIGlmKG5vZGUpe1xyXG4gICAgICAgICAgICAgICAgICAgIG5vZGUuZW1pdChcImdhbWVzdGFydF9ldmVudFwiKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgIC8v6ZqQ6JePZ2FtZWJlZm9yZVVJ6IqC54K5XHJcbiAgICAgICAgdmFyIGdhbWViZWZvcmVVSSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImdhbWViZWZvcmVVSVwiKVxyXG4gICAgICAgICAgICBpZihnYW1lYmVmb3JlVUkpe1xyXG4gICAgICAgICAgICAgICAgZ2FtZWJlZm9yZVVJLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgICAgICAgIC8v55uR5ZCs5pyN5Yqh5Zmo546p5a625oqi5Zyw5Li75raI5oGvXHJcbiAgICAgICAgbXlnbG9iYWwuc29ja2V0Lm9uUm9iU3RhdGUoZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCItLS0tLW9uUm9iU3RhdGVcIitKU09OLnN0cmluZ2lmeShldmVudCkpXHJcbiAgICAgICAgICAgICAgICAvL29uUm9iU3RhdGV7XCJhY2NvdW50aWRcIjpcIjIxNjI4NjZcIixcInN0YXRlXCI6MX1cclxuICAgICAgICAgICAgICAgIGZvcih2YXIgaT0wO2k8dGhpcy5wbGF5ZXJOb2RlTGlzdC5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgICAgICB2YXIgbm9kZSA9IHRoaXMucGxheWVyTm9kZUxpc3RbaV1cclxuICAgICAgICAgICAgICAgICAgICBpZihub2RlKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgLy/nu5lwbGF5ZXJub2Rl6IqC54K55Y+R6YCB5LqL5Lu2XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUuZW1pdChcInBsYXllcm5vZGVfcm9iX3N0YXRlX2V2ZW50XCIsZXZlbnQpXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgLy/ms6jlhoznm5HlkKzmnI3liqHlmajnoa7lrprlnLDkuLvmtojmga9cclxuICAgICAgICBteWdsb2JhbC5zb2NrZXQub25DaGFuZ2VNYXN0ZXIoZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9uQ2hhbmdlTWFzdGVyXCIrZXZlbnQpXHJcbiAgICAgICAgICAgIC8v5L+d5a2Y5LiA5LiL5Zyw5Li7aWRcclxuICAgICAgICAgICAgbXlnbG9iYWwucGxheWVyRGF0YS5tYXN0ZXJfYWNjb3VudGlkID0gZXZlbnRcclxuICAgICAgICAgICAgZm9yKHZhciBpPTA7aTx0aGlzLnBsYXllck5vZGVMaXN0Lmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIG5vZGUgPSB0aGlzLnBsYXllck5vZGVMaXN0W2ldXHJcbiAgICAgICAgICAgICAgICBpZihub2RlKXtcclxuICAgICAgICAgICAgICAgICAgICAvL+e7mXBsYXllcm5vZGXoioLngrnlj5HpgIHkuovku7ZcclxuICAgICAgICAgICAgICAgICAgICBub2RlLmVtaXQoXCJwbGF5ZXJub2RlX2NoYW5nZW1hc3Rlcl9ldmVudFwiLGV2ZW50KVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG4gICAgICAgIFxyXG4gICAgICAgIC8v5rOo5YaM55uR5ZCs5pyN5Yqh5Zmo5pi+56S65bqV54mM5raI5oGvXHJcbiAgICAgICAgbXlnbG9iYWwuc29ja2V0Lm9uU2hvd0JvdHRvbUNhcmQoZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgIGNvbnNvbGUubG9nKFwib25TaG93Qm90dG9tQ2FyZC0tLS0tLS0tLVwiK2V2ZW50KVxyXG4gICAgICAgICAgIHZhciBnYW1ldWlfbm9kZSA9ICB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJnYW1laW5nVUlcIilcclxuICAgICAgICAgICBpZihnYW1ldWlfbm9kZT09bnVsbCl7XHJcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJnZXQgY2hpbGRlciBuYW1lIGdhbWVpbmdVSVwiKVxyXG4gICAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgICAgIH1cclxuICAgICAgICAgICBnYW1ldWlfbm9kZS5lbWl0KFwic2hvd19ib3R0b21fY2FyZF9ldmVudFwiLGV2ZW50KVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuICAgIH0sXHJcblxyXG4gICAgLy9zZWF0X2luZGV46Ieq5bex5Zyo5oi/6Ze055qE5L2N572uaWRcclxuICAgIHNldFBsYXllclNlYXRQb3Moc2VhdF9pbmRleCl7XHJcbiAgICAgICAgaWYoc2VhdF9pbmRleCA8IDEgfHwgc2VhdF9pbmRleCA+IDMpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcInNlYXRfaW5kZXggZXJyb3JcIitzZWF0X2luZGV4KVxyXG4gICAgICAgICAgICByZXR1cm5cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKFwic2V0UGxheWVyU2VhdFBvcyBzZWF0X2luZGV4OlwiICsgc2VhdF9pbmRleClcclxuICAgICAgIFxyXG4gICAgICAgIC8v55WM6Z2i5L2N572u6L2s5YyW5oiQ6YC76L6R5L2N572uXHJcbiAgICAgICAgc3dpdGNoKHNlYXRfaW5kZXgpe1xyXG4gICAgICAgICAgICBjYXNlIDE6XHJcbiAgICAgICAgICAgICAgICAgICB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3NbMV0gPSAwXHJcbiAgICAgICAgICAgICAgICAgICB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3NbMl0gPSAxIFxyXG4gICAgICAgICAgICAgICAgICAgdGhpcy5wbGF5ZXJkYXRhX2xpc3RfcG9zWzNdID0gMlxyXG4gICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgICBjYXNlIDI6XHJcbiAgICAgICAgICAgICAgICAgICBcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbGF5ZXJkYXRhX2xpc3RfcG9zWzJdID0gMFxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucGxheWVyZGF0YV9saXN0X3Bvc1szXSA9IDFcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3NbMV0gPSAyXHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWtcclxuICAgICAgICAgICAgIGNhc2UgMzpcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3NbM10gPSAwICAgICBcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3NbMV0gPSAxXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbGF5ZXJkYXRhX2xpc3RfcG9zWzJdID0gMlxyXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IFxyXG4gICAgICAgICAgICAgIGJyZWFrICAgICAgXHJcbiAgICAgICAgfSBcclxuXHJcbiAgICB9LFxyXG5cclxuICAgIGFkZFBsYXllck5vZGUocGxheWVyX2RhdGEpe1xyXG4gICAgICAgIHZhciBwbGF5ZXJub2RlX2luc3QgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnBsYXllcl9ub2RlX3ByZWZhYnMpXHJcbiAgICAgICAgcGxheWVybm9kZV9pbnN0LnBhcmVudCA9IHRoaXMubm9kZVxyXG4gICAgICAgIC8v5Yib5bu655qE6IqC54K55a2Y5YKo5ZyoZ2FtZXNjZW5l55qE5YiX6KGo5LitXHJcbiAgICAgICAgdGhpcy5wbGF5ZXJOb2RlTGlzdC5wdXNoKHBsYXllcm5vZGVfaW5zdClcclxuXHJcbiAgICAgICAgLy/njqnlrrblnKhyb29t6YeM55qE5L2N572u57Si5byVKOmAu+i+keS9jee9rilcclxuICAgICAgICB2YXIgaW5kZXggPSB0aGlzLnBsYXllcmRhdGFfbGlzdF9wb3NbcGxheWVyX2RhdGEuc2VhdGluZGV4XVxyXG4gICAgICAgIGNvbnNvbGUubG9nKFwiaW5kZXggXCIrcGxheWVyX2RhdGEuc2VhdGluZGV4KyBcIiBcIitpbmRleClcclxuICAgICAgICBwbGF5ZXJub2RlX2luc3QucG9zaXRpb24gPSB0aGlzLnBsYXllcnNfc2VhdF9wb3MuY2hpbGRyZW5baW5kZXhdLnBvc2l0aW9uXHJcbiAgICAgICAgcGxheWVybm9kZV9pbnN0LmdldENvbXBvbmVudChcInBsYXllcl9ub2RlXCIpLmluaXRfZGF0YShwbGF5ZXJfZGF0YSxpbmRleClcclxuICAgIH0sXHJcblxyXG4gICAgc3RhcnQgKCkge1xyXG4gICAgfSxcclxuXHJcbiAgICAvKlxyXG4gICAgIC8v6YCa6L+HYWNjb3VudGlk6I635Y+W55So5oi35Ye654mM5pS+5ZyoZ2FtZXNjZW5k55qE5L2N572uIFxyXG4gICAgIOWBmuazle+8muWFiOaUvjPkuKroioLngrnlnKhnYW1lYWNlbmXnmoTlnLrmma/kuK1jYXJkc291dHpvbmUoMDEyKVxyXG4gICAgICAgICAgIFxyXG4gICAgKi9cclxuICAgIGdldFVzZXJPdXRDYXJkUG9zQnlBY2NvdW50KGFjY291bnRpZCl7XHJcbiAgICAgICAgY29uc29sZS5sb2coXCJnZXRVc2VyT3V0Q2FyZFBvc0J5QWNjb3VudCBhY2NvdW50aWQ6XCIrYWNjb3VudGlkKVxyXG4gICAgICAgIGZvcih2YXIgaT0wO2k8dGhpcy5wbGF5ZXJOb2RlTGlzdC5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgdmFyIG5vZGUgPSB0aGlzLnBsYXllck5vZGVMaXN0W2ldXHJcbiAgICAgICAgICAgIGlmKG5vZGUpe1xyXG4gICAgICAgICAgICAgICAgLy/ojrflj5boioLngrnnu5HlrprnmoTnu4Tku7ZcclxuICAgICAgICAgICAgICAgIHZhciBub2RlX3NjcmlwdCA9IG5vZGUuZ2V0Q29tcG9uZW50KFwicGxheWVyX25vZGVcIilcclxuICAgICAgICAgICAgICAgIC8v5aaC5p6cYWNjb3VudGlk5ZKMcGxheWVyX25vZGXoioLngrnnu5HlrprnmoRhY2NvdW50aWTnm7jlkIxcclxuICAgICAgICAgICAgICAgIC8v5o6l6I635Y+WcGxheWVyX25vZGXnmoTlrZDoioLngrlcclxuICAgICAgICAgICAgICAgIGlmKG5vZGVfc2NyaXB0LmFjY291bnRpZD09PWFjY291bnRpZCl7XHJcbiAgICAgICAgICAgICAgICAgIHZhciBzZWF0X25vZGUgPSB0aGlzLnBsYXllcnNfc2VhdF9wb3MuY2hpbGRyZW5bbm9kZV9zY3JpcHQuc2VhdF9pbmRleF1cclxuICAgICAgICAgICAgICAgICAgdmFyIGluZGV4X25hbWUgPSBcImNhcmRzb3V0em9uZVwiK25vZGVfc2NyaXB0LnNlYXRfaW5kZXhcclxuICAgICAgICAgICAgICAgICAgLy9jb25zb2xlLmxvZyhcImdldFVzZXJPdXRDYXJkUG9zQnlBY2NvdW50IGluZGV4X25hbWU6XCIraW5kZXhfbmFtZSlcclxuICAgICAgICAgICAgICAgICAgdmFyIG91dF9jYXJkX25vZGUgPSBzZWF0X25vZGUuZ2V0Q2hpbGRCeU5hbWUoaW5kZXhfbmFtZSlcclxuICAgICAgICAgICAgICAgICAgLy9jb25zb2xlLmxvZyhcIk91dFpvbmU6XCIrIG91dF9jYXJkX25vZGUubmFtZSlcclxuICAgICAgICAgICAgICAgICAgcmV0dXJuIG91dF9jYXJkX25vZGVcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIG51bGxcclxuICAgIH0sXHJcbiAgICAvLyB1cGRhdGUgKGR0KSB7fSxcclxufSk7XHJcbiJdfQ==