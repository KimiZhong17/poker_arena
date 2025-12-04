
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/gameScene/gameingUI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'fc5fbLb+LFG+rCIt1gYkSVX', 'gameingUI');
// scripts/gameScene/gameingUI.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    gameingUI: cc.Node,
    card_prefab: cc.Prefab,
    robUI: cc.Node,
    bottom_card_pos_node: cc.Node,
    playingUI_node: cc.Node,
    tipsLabel: cc.Label //玩家出牌不合法的tips
  },
  onLoad: function onLoad() {
    //自己牌列表 
    this.cards_nods = [];
    this.card_width = 0;
    //当前可以抢地主的accountid
    this.rob_player_accountid = 0;
    //发牌动画是否结束
    this.fapai_end = false;
    //底牌数组
    this.bottom_card = [];
    //底牌的json对象数据
    this.bottom_card_data = [];
    this.choose_card_data = [];
    this.outcar_zone = [];
    this.push_card_tmp = [];
    //监听服务器:下发牌消息
    _mygolbal["default"].socket.onPushCards(function (data) {
      console.log("onPushCards" + JSON.stringify(data));
      this.card_data = data;
      this.cur_index_card = data.length - 1;
      this.pushCard(data);
      if (isopen_sound) {
        //循环播放发牌音效
        // this.fapai_audioID = cc.audioEngine.play(cc.url.raw("resources/sound/fapai1.mp3"),true)
        console.log("start fapai_audioID" + this.fapai_audioID);
      }
      //左边移动定时器
      this.scheduleOnce(this._runactive_pushcard.bind(this), 0.3);
      this.node.parent.emit("pushcard_other_event");
    }.bind(this));

    //监听服务器:通知抢地主消息,显示相应的UI
    _mygolbal["default"].socket.onCanRobState(function (data) {
      console.log("onCanRobState" + JSON.stringify(data));
      //这里需要2个变量条件：自己是下一个抢地主，2发牌动画结束
      this.rob_player_accountid = data;
      if (data == _mygolbal["default"].playerData.accountID && this.fapai_end == true) {
        this.robUI.active = true;
      }
    }.bind(this));

    //监听服务器可以出牌消息
    _mygolbal["default"].socket.onCanChuCard(function (data) {
      console.log("onCanRobState" + JSON.stringify(data));
      //判断是不是自己能出牌
      if (data == _mygolbal["default"].playerData.accountID) {
        //先清理出牌区域
        this.clearOutZone(_mygolbal["default"].playerData.accountID);
        //先把自己出牌列表置空
        //this.choose_card_data=[]
        //显示可以出牌的UI
        this.playingUI_node.active = true;
      }
    }.bind(this));

    //监听服务器：其他玩家出牌消息
    _mygolbal["default"].socket.onOtherPlayerChuCard(function (data) {
      //{"accountid":"2357540","cards":[{"cardid":4,"card_data":{"index":4,"value":1,"shape":1}}]}
      console.log("onOtherPlayerChuCard" + JSON.stringify(data));
      var accountid = data.accountid;
      var gameScene_script = this.node.parent.getComponent("gameScene");
      //获取出牌区域节点
      var outCard_node = gameScene_script.getUserOutCardPosByAccount(accountid);
      if (outCard_node == null) {
        return;
      }
      var node_cards = [];
      for (var i = 0; i < data.cards.length; i++) {
        var card = cc.instantiate(this.card_prefab);
        card.getComponent("card").showCards(data.cards[i].card_data, _mygolbal["default"].playerData.accountID);
        node_cards.push(card);
      }
      this.appendOtherCardsToOutZone(outCard_node, node_cards, 0);
    }.bind(this));

    //内部事件:显示底牌事件,data是三张底牌数据
    this.node.on("show_bottom_card_event", function (data) {
      console.log("----show_bottom_card_event", +data);
      this.bottom_card_data = data;
      for (var i = 0; i < data.length; i++) {
        var card = this.bottom_card[i];
        var show_data = data[i];
        var call_data = {
          "obj": card,
          "data": show_data
        };
        console.log("bottom show_data:" + JSON.stringify(show_data));
        var run = cc.callFunc(function (target, activedata) {
          var show_card = activedata.obj;
          var show_data = activedata.data;
          //console.log("cc.callFunc:"+JSON.stringify(show_data))
          show_card.getComponent("card").showCards(show_data);
        }, this, call_data);
        card.runAction(cc.sequence(cc.rotateBy(0, 0, 180), cc.rotateBy(0.2, 0, -90), run, cc.rotateBy(0.2, 0, -90), cc.scaleBy(1, 1.2)));
        if (isopen_sound) {
          cc.audioEngine.play(cc.url.raw("resources/sound/start.mp3"));
        }
      }

      //this.node.parent.emit("change_room_state_event",RoomState.ROOM_PLAYING)
      //如果自己地主，给加上三张底牌
      if (_mygolbal["default"].playerData.accountID == _mygolbal["default"].playerData.master_accountid) {
        this.scheduleOnce(this.pushThreeCard.bind(this), 0.2);
      }
    }.bind(this));

    //注册监听一个选择牌消息 
    this.node.on("choose_card_event", function (event) {
      console.log("choose_card_event:" + JSON.stringify(event));
      var detail = event;
      this.choose_card_data.push(detail);
    }.bind(this));
    this.node.on("unchoose_card_event", function (event) {
      console.log("unchoose_card_event:" + event);
      var detail = event;
      for (var i = 0; i < this.choose_card_data.length; i++) {
        if (this.choose_card_data[i].cardid == detail) {
          this.choose_card_data.splice(i, 1);
        }
      }
    }.bind(this));
  },
  start: function start() {},
  //处理发牌的效果
  _runactive_pushcard: function _runactive_pushcard() {
    //console.log("_runactive_pushcard:"+this.cur_index_card)
    if (this.cur_index_card < 0) {
      console.log("pushcard end");
      //发牌动画完成，显示抢地主按钮
      //this.robUI.active = true
      this.fapai_end = true;
      if (this.rob_player_accountid == _mygolbal["default"].playerData.accountID) {
        this.robUI.active = true;
      }
      if (isopen_sound) {
        //console.log("start fapai_audioID"+this.fapai_audioID) 
        cc.audioEngine.stop(this.fapai_audioID);
      }

      //通知gamescene节点，倒计时
      var sendevent = this.rob_player_accountid;
      this.node.parent.emit("canrob_event", sendevent);
      return;
    }

    //原有逻辑  
    // var move_node = this.cards_nods[this.cur_index_card]
    // move_node.active = true
    // var newx = move_node.x + (this.card_width * 0.4*this.cur_index_card) - (this.card_width * 0.4)
    // var action = cc.moveTo(0.1, cc.v2(newx, -250));
    // move_node.runAction(action)
    // this.cur_index_card--
    // this.scheduleOnce(this._runactive_pushcard.bind(this),0.3)

    var move_node = this.cards_nods[this.cards_nods.length - this.cur_index_card - 1];
    move_node.active = true;
    this.push_card_tmp.push(move_node);
    this.fapai_audioID = cc.audioEngine.play(cc.url.raw("resources/sound/fapai1.mp3"));
    for (var i = 0; i < this.push_card_tmp.length - 1; i++) {
      var move_node = this.push_card_tmp[i];
      var newx = move_node.x - this.card_width * 0.4;
      var action = cc.moveTo(0.1, cc.v2(newx, -250));
      move_node.runAction(action);
    }
    this.cur_index_card--;
    this.scheduleOnce(this._runactive_pushcard.bind(this), 0.3);
  },
  //对牌排序
  sortCard: function sortCard() {
    this.cards_nods.sort(function (x, y) {
      var a = x.getComponent("card").card_data;
      var b = y.getComponent("card").card_data;
      if (a.hasOwnProperty('value') && b.hasOwnProperty('value')) {
        return b.value - a.value;
      }
      if (a.hasOwnProperty('king') && !b.hasOwnProperty('king')) {
        return -1;
      }
      if (!a.hasOwnProperty('king') && b.hasOwnProperty('king')) {
        return 1;
      }
      if (a.hasOwnProperty('king') && b.hasOwnProperty('king')) {
        return b.king - a.king;
      }
    });
    //var x = this.cards_nods[0].x;
    //这里使用固定坐标，因为取this.cards_nods[0].xk可能排序为完成，导致x错误
    //所以做1000毫秒的延时
    var timeout = 1000;
    setTimeout(function () {
      //var x = -417.6 
      var x = this.cards_nods[0].x;
      console.log("sort x:" + x);
      for (var i = 0; i < this.cards_nods.length; i++) {
        var card = this.cards_nods[i];
        card.zIndex = i; //设置牌的叠加次序,zindex越大显示在上面
        card.x = x + card.width * 0.4 * i;
      }
    }.bind(this), timeout);
  },
  pushCard: function pushCard(data) {
    if (data) {
      data.sort(function (a, b) {
        if (a.hasOwnProperty('value') && b.hasOwnProperty('value')) {
          return b.value - a.value;
        }
        if (a.hasOwnProperty('king') && !b.hasOwnProperty('king')) {
          return -1;
        }
        if (!a.hasOwnProperty('king') && b.hasOwnProperty('king')) {
          return 1;
        }
        if (a.hasOwnProperty('king') && b.hasOwnProperty('king')) {
          return b.king - a.king;
        }
      });
    }
    //创建card预制体
    this.cards_nods = [];
    for (var i = 0; i < 17; i++) {
      var card = cc.instantiate(this.card_prefab);
      card.scale = 0.8;
      card.parent = this.node.parent;
      //card.x = card.width * 0.4 * (17 - 1) * (-0.5) + card.width * 0.4 * 0;
      card.x = card.width * 0.4 * -0.5 * -16 + card.width * 0.4 * 0;
      //这里实现为，每发一张牌，放在已经发的牌最后，然后整体移动
      card.y = -250;
      card.active = false;
      card.getComponent("card").showCards(data[i], _mygolbal["default"].playerData.accountID);
      //存储牌的信息,用于后面发牌效果
      this.cards_nods.push(card);
      this.card_width = card.width;
    }

    //创建3张底牌
    this.bottom_card = [];
    for (var i = 0; i < 3; i++) {
      var di_card = cc.instantiate(this.card_prefab);
      di_card.scale = 0.4;
      di_card.position = this.bottom_card_pos_node.position;
      //三张牌，中间坐标就是bottom_card_pos_node节点坐标，
      //0,和2两张牌左右移动windth*0.4
      if (i == 0) {
        di_card.x = di_card.x - di_card.width * 0.4;
      } else if (i == 2) {
        di_card.x = di_card.x + di_card.width * 0.4;
      }

      //di_card.x = di_card.width-i*di_card.width-20
      //di_card.y=60
      di_card.parent = this.node.parent;
      //存储在容器里
      this.bottom_card.push(di_card);
    }
  },
  //给玩家发送三张底牌后，过1s,把牌设置到y=-250位置效果
  schedulePushThreeCard: function schedulePushThreeCard() {
    for (var i = 0; i < this.cards_nods.length; i++) {
      var card = this.cards_nods[i];
      if (card.y == -230) {
        card.y = -250;
      }
    }
  },
  //给地主发三张排，并显示在原有牌的后面
  pushThreeCard: function pushThreeCard() {
    //每张牌的其实位置 
    var last_card_x = this.cards_nods[this.cards_nods.length - 1].x;
    for (var i = 0; i < this.bottom_card_data.length; i++) {
      var card = cc.instantiate(this.card_prefab);
      card.scale = 0.8;
      card.parent = this.node.parent;
      card.x = last_card_x + (i + 1) * this.card_width * 0.4;
      card.y = -230; //先把底盘放在-230，在设置个定时器下移到-250的位置

      //console.log("pushThreeCard x:"+card.x)
      card.getComponent("card").showCards(this.bottom_card_data[i], _mygolbal["default"].playerData.accountID);
      card.active = true;
      this.cards_nods.push(card);
    }
    this.sortCard();
    //设置一个定时器，在2s后，修改y坐标为-250
    this.scheduleOnce(this.schedulePushThreeCard.bind(this), 2);
  },
  destoryCard: function destoryCard(accountid, choose_card) {
    if (choose_card.length == 0) {
      return;
    }

    /*出牌逻辑
      1. 将选中的牌 从父节点中移除
      2. 从this.cards_nods 数组中，删除 选中的牌 
      3. 将 “选中的牌” 添加到出牌区域
          3.1 清空出牌区域
          3.2 添加子节点
          3.3 设置scale
          3.4 设置position
      4.  重新设置手中的牌的位置  this.updateCards();
    */
    //1/2步骤删除自己手上的card节点 
    var destroy_card = [];
    for (var i = 0; i < choose_card.length; i++) {
      for (var j = 0; j < this.cards_nods.length; j++) {
        var card_id = this.cards_nods[j].getComponent("card").card_id;
        if (card_id == choose_card[i].cardid) {
          console.log("destroy card id:" + card_id);
          //this.cards_nods[j].destroy()
          this.cards_nods[j].removeFromParent(true);
          destroy_card.push(this.cards_nods[j]);
          this.cards_nods.splice(j, 1);
        }
      }
    }
    this.appendCardsToOutZone(accountid, destroy_card);
    this.updateCards();
  },
  //清除显示出牌节点全部子节点(就是把出牌的清空)
  clearOutZone: function clearOutZone(accountid) {
    var gameScene_script = this.node.parent.getComponent("gameScene");
    var outCard_node = gameScene_script.getUserOutCardPosByAccount(accountid);
    var children = outCard_node.children;
    for (var i = 0; i < children.length; i++) {
      var card = children[i];
      card.destroy();
    }
    outCard_node.removeAllChildren(true);
  },
  //对出的牌做排序
  pushCardSort: function pushCardSort(cards) {
    if (cards.length == 1) {
      return;
    }
    cards.sort(function (x, y) {
      var a = x.getComponent("card").card_data;
      var b = y.getComponent("card").card_data;
      if (a.hasOwnProperty('value') && b.hasOwnProperty('value')) {
        return b.value - a.value;
      }
      if (a.hasOwnProperty('king') && !b.hasOwnProperty('king')) {
        return -1;
      }
      if (!a.hasOwnProperty('king') && b.hasOwnProperty('king')) {
        return 1;
      }
      if (a.hasOwnProperty('king') && b.hasOwnProperty('king')) {
        return b.king - a.king;
      }
    });
  },
  appendOtherCardsToOutZone: function appendOtherCardsToOutZone(outCard_node, cards, yoffset) {
    outCard_node.removeAllChildren(true);

    //console.log("appendOtherCardsToOutZone length"+cards.length)
    //添加新的子节点
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      outCard_node.addChild(card, 100 + i); //第二个参数是zorder,保证牌不能被遮住
    }

    //对出牌进行排序
    //设置出牌节点的坐标
    var zPoint = cards.length / 2;
    //console.log("appendOtherCardsToOutZone zeroPoint:"+zPoint)
    for (var i = 0; i < cards.length; i++) {
      var cardNode = outCard_node.getChildren()[i];
      var x = (i - zPoint) * 30;
      var y = cardNode.y + yoffset; //因为每个节点需要的Y不一样，做参数传入
      //console.log("-----cardNode: x:"+x+" y:"+y)
      cardNode.setScale(0.5, 0.5);
      cardNode.setPosition(x, y);
    }
  },
  //将 “选中的牌” 添加到出牌区域
  //destroy_card是玩家本次出的牌
  appendCardsToOutZone: function appendCardsToOutZone(accountid, destroy_card) {
    if (destroy_card.length == 0) {
      return;
    }
    //先给本次出的牌做一个排序
    this.pushCardSort(destroy_card);
    //console.log("appendCardsToOutZone")
    var gameScene_script = this.node.parent.getComponent("gameScene");
    //获取出牌区域节点
    var outCard_node = gameScene_script.getUserOutCardPosByAccount(accountid);
    this.appendOtherCardsToOutZone(outCard_node, destroy_card, 360);
    //sconsole.log("OutZone:"+outCard_node.name)
  },
  //重新排序手上的牌,并移动
  updateCards: function updateCards() {
    var zeroPoint = this.cards_nods.length / 2;
    //var last_card_x = this.cards_nods[this.cards_nods.length-1].x
    for (var i = 0; i < this.cards_nods.length; i++) {
      var cardNode = this.cards_nods[i];
      var x = (i - zeroPoint) * (this.card_width * 0.4);
      cardNode.setPosition(x, -250);
    }
  },
  playPushCardSound: function playPushCardSound(card_name) {
    console.log("playPushCardSound:" + card_name);
    if (card_name == "") {
      return;
    }
    switch (card_name) {
      case CardsValue.one.name:
        break;
      case CardsValue["double"].name:
        if (isopen_sound) {
          cc.audioEngine.play(cc.url.raw("resources/sound/duizi.mp3"));
        }
        break;
    }
  },
  // update (dt) {},
  onButtonClick: function onButtonClick(event, customData) {
    switch (customData) {
      case "btn_qiandz":
        console.log("btn_qiandz");
        _mygolbal["default"].socket.requestRobState(qian_state.qian);
        this.robUI.active = false;
        if (isopen_sound) {
          cc.audioEngine.play(cc.url.raw("resources/sound/woman_jiao_di_zhu.ogg"));
        }
        break;
      case "btn_buqiandz":
        console.log("btn_buqiandz");
        _mygolbal["default"].socket.requestRobState(qian_state.buqiang);
        this.robUI.active = false;
        if (isopen_sound) {
          cc.audioEngine.play(cc.url.raw("resources/sound/woman_bu_jiao.ogg"));
        }
        break;
      case "nopushcard":
        //不出牌
        _mygolbal["default"].socket.request_buchu_card([], null);
        this.playingUI_node.active = false;
        break;
      case "pushcard":
        //出牌
        //先获取本次出牌数据
        if (this.choose_card_data.length == 0) {
          this.tipsLabel.string = "请选择牌!";
          setTimeout(function () {
            this.tipsLabel.string = "";
          }.bind(this), 2000);
        }
        _mygolbal["default"].socket.request_chu_card(this.choose_card_data, function (err, data) {
          if (err) {
            console.log("request_chu_card:" + err);
            console.log("request_chu_card" + JSON.stringify(data));
            if (this.tipsLabel.string == "") {
              this.tipsLabel.string = data.msg;
              setTimeout(function () {
                this.tipsLabel.string = "";
              }.bind(this), 2000);
            }

            //出牌失败，把选择的牌归位
            for (var i = 0; i < this.cards_nods.length; i++) {
              var card = this.cards_nods[i];
              card.emit("reset_card_flag");
            }
            this.choose_card_data = [];
          } else {
            //出牌成功
            console.log("resp_chu_card data:" + JSON.stringify(data));
            this.playingUI_node.active = false;
            //播放出牌的声音
            //resp_chu_card data:{"account":"2519901","msg":"sucess","cardvalue":{"name":"Double","value":1}}
            //{"type":"other_chucard_notify","result":0,"data":{"accountid":"2519901","cards":[{"cardid":24,"card_data":{"index":24,"value":6,"shape":1}},{"cardid":26,"card_data":{"index":26,"value":6,"shape":3}}]},"callBackIndex":0}
            this.playPushCardSound(data.cardvalue.name);
            this.destoryCard(data.account, this.choose_card_data);
            this.choose_card_data = [];
          }
        }.bind(this));
        //this.playingUI_node.active = false
        break;
      case "tipcard":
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVNjZW5lXFxnYW1laW5nVUkuanMiXSwibmFtZXMiOlsiX215Z29sYmFsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJnYW1laW5nVUkiLCJOb2RlIiwiY2FyZF9wcmVmYWIiLCJQcmVmYWIiLCJyb2JVSSIsImJvdHRvbV9jYXJkX3Bvc19ub2RlIiwicGxheWluZ1VJX25vZGUiLCJ0aXBzTGFiZWwiLCJMYWJlbCIsIm9uTG9hZCIsImNhcmRzX25vZHMiLCJjYXJkX3dpZHRoIiwicm9iX3BsYXllcl9hY2NvdW50aWQiLCJmYXBhaV9lbmQiLCJib3R0b21fY2FyZCIsImJvdHRvbV9jYXJkX2RhdGEiLCJjaG9vc2VfY2FyZF9kYXRhIiwib3V0Y2FyX3pvbmUiLCJwdXNoX2NhcmRfdG1wIiwibXlnbG9iYWwiLCJzb2NrZXQiLCJvblB1c2hDYXJkcyIsImRhdGEiLCJjb25zb2xlIiwibG9nIiwiSlNPTiIsInN0cmluZ2lmeSIsImNhcmRfZGF0YSIsImN1cl9pbmRleF9jYXJkIiwibGVuZ3RoIiwicHVzaENhcmQiLCJpc29wZW5fc291bmQiLCJmYXBhaV9hdWRpb0lEIiwic2NoZWR1bGVPbmNlIiwiX3J1bmFjdGl2ZV9wdXNoY2FyZCIsImJpbmQiLCJub2RlIiwicGFyZW50IiwiZW1pdCIsIm9uQ2FuUm9iU3RhdGUiLCJwbGF5ZXJEYXRhIiwiYWNjb3VudElEIiwiYWN0aXZlIiwib25DYW5DaHVDYXJkIiwiY2xlYXJPdXRab25lIiwib25PdGhlclBsYXllckNodUNhcmQiLCJhY2NvdW50aWQiLCJnYW1lU2NlbmVfc2NyaXB0IiwiZ2V0Q29tcG9uZW50Iiwib3V0Q2FyZF9ub2RlIiwiZ2V0VXNlck91dENhcmRQb3NCeUFjY291bnQiLCJub2RlX2NhcmRzIiwiaSIsImNhcmRzIiwiY2FyZCIsImluc3RhbnRpYXRlIiwic2hvd0NhcmRzIiwicHVzaCIsImFwcGVuZE90aGVyQ2FyZHNUb091dFpvbmUiLCJvbiIsInNob3dfZGF0YSIsImNhbGxfZGF0YSIsInJ1biIsImNhbGxGdW5jIiwidGFyZ2V0IiwiYWN0aXZlZGF0YSIsInNob3dfY2FyZCIsInJ1bkFjdGlvbiIsInNlcXVlbmNlIiwicm90YXRlQnkiLCJzY2FsZUJ5IiwiYXVkaW9FbmdpbmUiLCJwbGF5IiwidXJsIiwicmF3IiwibWFzdGVyX2FjY291bnRpZCIsInB1c2hUaHJlZUNhcmQiLCJldmVudCIsImRldGFpbCIsImNhcmRpZCIsInNwbGljZSIsInN0YXJ0Iiwic3RvcCIsInNlbmRldmVudCIsIm1vdmVfbm9kZSIsIm5ld3giLCJ4IiwiYWN0aW9uIiwibW92ZVRvIiwidjIiLCJzb3J0Q2FyZCIsInNvcnQiLCJ5IiwiYSIsImIiLCJoYXNPd25Qcm9wZXJ0eSIsInZhbHVlIiwia2luZyIsInRpbWVvdXQiLCJzZXRUaW1lb3V0IiwiekluZGV4Iiwid2lkdGgiLCJzY2FsZSIsImRpX2NhcmQiLCJwb3NpdGlvbiIsInNjaGVkdWxlUHVzaFRocmVlQ2FyZCIsImxhc3RfY2FyZF94IiwiZGVzdG9yeUNhcmQiLCJjaG9vc2VfY2FyZCIsImRlc3Ryb3lfY2FyZCIsImoiLCJjYXJkX2lkIiwicmVtb3ZlRnJvbVBhcmVudCIsImFwcGVuZENhcmRzVG9PdXRab25lIiwidXBkYXRlQ2FyZHMiLCJjaGlsZHJlbiIsImRlc3Ryb3kiLCJyZW1vdmVBbGxDaGlsZHJlbiIsInB1c2hDYXJkU29ydCIsInlvZmZzZXQiLCJhZGRDaGlsZCIsInpQb2ludCIsImNhcmROb2RlIiwiZ2V0Q2hpbGRyZW4iLCJzZXRTY2FsZSIsInNldFBvc2l0aW9uIiwiemVyb1BvaW50IiwicGxheVB1c2hDYXJkU291bmQiLCJjYXJkX25hbWUiLCJDYXJkc1ZhbHVlIiwib25lIiwibmFtZSIsIm9uQnV0dG9uQ2xpY2siLCJjdXN0b21EYXRhIiwicmVxdWVzdFJvYlN0YXRlIiwicWlhbl9zdGF0ZSIsInFpYW4iLCJidXFpYW5nIiwicmVxdWVzdF9idWNodV9jYXJkIiwic3RyaW5nIiwicmVxdWVzdF9jaHVfY2FyZCIsImVyciIsIm1zZyIsImNhcmR2YWx1ZSIsImFjY291bnQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsU0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQXdDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsZ0JBQUFBLEdBQUE7QUFFeENFLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDUkMsU0FBUyxFQUFFSixFQUFFLENBQUNLLElBQUk7SUFDbEJDLFdBQVcsRUFBQ04sRUFBRSxDQUFDTyxNQUFNO0lBQ3JCQyxLQUFLLEVBQUNSLEVBQUUsQ0FBQ0ssSUFBSTtJQUNiSSxvQkFBb0IsRUFBQ1QsRUFBRSxDQUFDSyxJQUFJO0lBQzVCSyxjQUFjLEVBQUNWLEVBQUUsQ0FBQ0ssSUFBSTtJQUN0Qk0sU0FBUyxFQUFDWCxFQUFFLENBQUNZLEtBQUssQ0FBRTtFQUV4QixDQUFDO0VBRURDLE1BQU0sV0FBQUEsT0FBQSxFQUFJO0lBQ047SUFDQSxJQUFJLENBQUNDLFVBQVUsR0FBRyxFQUFFO0lBQ3BCLElBQUksQ0FBQ0MsVUFBVSxHQUFHLENBQUM7SUFDbkI7SUFDQSxJQUFJLENBQUNDLG9CQUFvQixHQUFHLENBQUM7SUFDN0I7SUFDQSxJQUFJLENBQUNDLFNBQVMsR0FBRyxLQUFLO0lBQ3RCO0lBQ0EsSUFBSSxDQUFDQyxXQUFXLEdBQUcsRUFBRTtJQUNyQjtJQUNBLElBQUksQ0FBQ0MsZ0JBQWdCLEdBQUMsRUFBRTtJQUN4QixJQUFJLENBQUNDLGdCQUFnQixHQUFDLEVBQUU7SUFDeEIsSUFBSSxDQUFDQyxXQUFXLEdBQUcsRUFBRTtJQUVyQixJQUFJLENBQUNDLGFBQWEsR0FBRyxFQUFFO0lBQ3ZCO0lBQ0FDLG9CQUFRLENBQUNDLE1BQU0sQ0FBQ0MsV0FBVyxDQUFDLFVBQVNDLElBQUksRUFBQztNQUN0Q0MsT0FBTyxDQUFDQyxHQUFHLENBQUMsYUFBYSxHQUFDQyxJQUFJLENBQUNDLFNBQVMsQ0FBQ0osSUFBSSxDQUFDLENBQUM7TUFDL0MsSUFBSSxDQUFDSyxTQUFTLEdBQUdMLElBQUk7TUFDckIsSUFBSSxDQUFDTSxjQUFjLEdBQUdOLElBQUksQ0FBQ08sTUFBTSxHQUFHLENBQUM7TUFDckMsSUFBSSxDQUFDQyxRQUFRLENBQUNSLElBQUksQ0FBQztNQUNuQixJQUFHUyxZQUFZLEVBQUM7UUFDWjtRQUNEO1FBQ0NSLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHFCQUFxQixHQUFDLElBQUksQ0FBQ1EsYUFBYSxDQUFDO01BQ3pEO01BQ0M7TUFDRCxJQUFJLENBQUNDLFlBQVksQ0FBQyxJQUFJLENBQUNDLG1CQUFtQixDQUFDQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUMsR0FBRyxDQUFDO01BQzFELElBQUksQ0FBQ0MsSUFBSSxDQUFDQyxNQUFNLENBQUNDLElBQUksQ0FBQyxzQkFBc0IsQ0FBQztJQUVqRCxDQUFDLENBQUNILElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQzs7SUFFYjtJQUNBaEIsb0JBQVEsQ0FBQ0MsTUFBTSxDQUFDbUIsYUFBYSxDQUFDLFVBQVNqQixJQUFJLEVBQUM7TUFDeENDLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGVBQWUsR0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNKLElBQUksQ0FBQyxDQUFDO01BQ2pEO01BQ0EsSUFBSSxDQUFDVixvQkFBb0IsR0FBR1UsSUFBSTtNQUNoQyxJQUFHQSxJQUFJLElBQUVILG9CQUFRLENBQUNxQixVQUFVLENBQUNDLFNBQVMsSUFBSSxJQUFJLENBQUM1QixTQUFTLElBQUUsSUFBSSxFQUFDO1FBQzNELElBQUksQ0FBQ1QsS0FBSyxDQUFDc0MsTUFBTSxHQUFHLElBQUk7TUFDNUI7SUFFSixDQUFDLENBQUNQLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQzs7SUFFYjtJQUNBaEIsb0JBQVEsQ0FBQ0MsTUFBTSxDQUFDdUIsWUFBWSxDQUFDLFVBQVNyQixJQUFJLEVBQUM7TUFDdkNDLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGVBQWUsR0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNKLElBQUksQ0FBQyxDQUFDO01BQ2pEO01BQ0EsSUFBR0EsSUFBSSxJQUFFSCxvQkFBUSxDQUFDcUIsVUFBVSxDQUFDQyxTQUFTLEVBQUM7UUFDbkM7UUFDQSxJQUFJLENBQUNHLFlBQVksQ0FBQ3pCLG9CQUFRLENBQUNxQixVQUFVLENBQUNDLFNBQVMsQ0FBQztRQUNoRDtRQUNBO1FBQ0E7UUFDQSxJQUFJLENBQUNuQyxjQUFjLENBQUNvQyxNQUFNLEdBQUcsSUFBSTtNQUVyQztJQUNKLENBQUMsQ0FBQ1AsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDOztJQUViO0lBQ0FoQixvQkFBUSxDQUFDQyxNQUFNLENBQUN5QixvQkFBb0IsQ0FBQyxVQUFTdkIsSUFBSSxFQUFDO01BQy9DO01BQ0FDLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHNCQUFzQixHQUFDQyxJQUFJLENBQUNDLFNBQVMsQ0FBQ0osSUFBSSxDQUFDLENBQUM7TUFFeEQsSUFBSXdCLFNBQVMsR0FBR3hCLElBQUksQ0FBQ3dCLFNBQVM7TUFDOUIsSUFBSUMsZ0JBQWdCLEdBQUcsSUFBSSxDQUFDWCxJQUFJLENBQUNDLE1BQU0sQ0FBQ1csWUFBWSxDQUFDLFdBQVcsQ0FBQztNQUNqRTtNQUNBLElBQUlDLFlBQVksR0FBR0YsZ0JBQWdCLENBQUNHLDBCQUEwQixDQUFDSixTQUFTLENBQUM7TUFDekUsSUFBR0csWUFBWSxJQUFFLElBQUksRUFBQztRQUNsQjtNQUNKO01BRUEsSUFBSUUsVUFBVSxHQUFHLEVBQUU7TUFDbkIsS0FBSSxJQUFJQyxDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUM5QixJQUFJLENBQUMrQixLQUFLLENBQUN4QixNQUFNLEVBQUN1QixDQUFDLEVBQUUsRUFBQztRQUNoQyxJQUFJRSxJQUFJLEdBQUcxRCxFQUFFLENBQUMyRCxXQUFXLENBQUMsSUFBSSxDQUFDckQsV0FBVyxDQUFDO1FBQzNDb0QsSUFBSSxDQUFDTixZQUFZLENBQUMsTUFBTSxDQUFDLENBQUNRLFNBQVMsQ0FBQ2xDLElBQUksQ0FBQytCLEtBQUssQ0FBQ0QsQ0FBQyxDQUFDLENBQUN6QixTQUFTLEVBQUNSLG9CQUFRLENBQUNxQixVQUFVLENBQUNDLFNBQVMsQ0FBQztRQUMxRlUsVUFBVSxDQUFDTSxJQUFJLENBQUNILElBQUksQ0FBQztNQUN6QjtNQUNBLElBQUksQ0FBQ0kseUJBQXlCLENBQUNULFlBQVksRUFBQ0UsVUFBVSxFQUFDLENBQUMsQ0FBQztJQUc3RCxDQUFDLENBQUNoQixJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7O0lBRWI7SUFDQSxJQUFJLENBQUNDLElBQUksQ0FBQ3VCLEVBQUUsQ0FBQyx3QkFBd0IsRUFBQyxVQUFTckMsSUFBSSxFQUFDO01BQ2hEQyxPQUFPLENBQUNDLEdBQUcsQ0FBQyw0QkFBNEIsRUFBQyxDQUFDRixJQUFJLENBQUM7TUFFL0MsSUFBSSxDQUFDUCxnQkFBZ0IsR0FBR08sSUFBSTtNQUU1QixLQUFJLElBQUk4QixDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUM5QixJQUFJLENBQUNPLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO1FBQzFCLElBQUlFLElBQUksR0FBRyxJQUFJLENBQUN4QyxXQUFXLENBQUNzQyxDQUFDLENBQUM7UUFDOUIsSUFBSVEsU0FBUyxHQUFHdEMsSUFBSSxDQUFDOEIsQ0FBQyxDQUFDO1FBQ3ZCLElBQUlTLFNBQVMsR0FBRztVQUNaLEtBQUssRUFBQ1AsSUFBSTtVQUNWLE1BQU0sRUFBQ007UUFDWCxDQUFDO1FBQ0RyQyxPQUFPLENBQUNDLEdBQUcsQ0FBQyxtQkFBbUIsR0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNrQyxTQUFTLENBQUMsQ0FBQztRQUMxRCxJQUFJRSxHQUFHLEdBQUlsRSxFQUFFLENBQUNtRSxRQUFRLENBQUMsVUFBU0MsTUFBTSxFQUFDQyxVQUFVLEVBQUM7VUFFOUMsSUFBSUMsU0FBUyxHQUFHRCxVQUFVLENBQUN2RSxHQUFHO1VBQzlCLElBQUlrRSxTQUFTLEdBQUdLLFVBQVUsQ0FBQzNDLElBQUk7VUFDL0I7VUFDQTRDLFNBQVMsQ0FBQ2xCLFlBQVksQ0FBQyxNQUFNLENBQUMsQ0FBQ1EsU0FBUyxDQUFDSSxTQUFTLENBQUM7UUFFdkQsQ0FBQyxFQUFDLElBQUksRUFBQ0MsU0FBUyxDQUFDO1FBRWpCUCxJQUFJLENBQUNhLFNBQVMsQ0FBQ3ZFLEVBQUUsQ0FBQ3dFLFFBQVEsQ0FBQ3hFLEVBQUUsQ0FBQ3lFLFFBQVEsQ0FBQyxDQUFDLEVBQUMsQ0FBQyxFQUFDLEdBQUcsQ0FBQyxFQUFDekUsRUFBRSxDQUFDeUUsUUFBUSxDQUFDLEdBQUcsRUFBQyxDQUFDLEVBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRVAsR0FBRyxFQUMzRWxFLEVBQUUsQ0FBQ3lFLFFBQVEsQ0FBQyxHQUFHLEVBQUMsQ0FBQyxFQUFDLENBQUMsRUFBRSxDQUFDLEVBQUN6RSxFQUFFLENBQUMwRSxPQUFPLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFFM0MsSUFBR3ZDLFlBQVksRUFBQztVQUNabkMsRUFBRSxDQUFDMkUsV0FBVyxDQUFDQyxJQUFJLENBQUM1RSxFQUFFLENBQUM2RSxHQUFHLENBQUNDLEdBQUcsQ0FBQywyQkFBMkIsQ0FBQyxDQUFDO1FBQy9EO01BQ0w7O01BRUE7TUFDQTtNQUNBLElBQUd2RCxvQkFBUSxDQUFDcUIsVUFBVSxDQUFDQyxTQUFTLElBQUV0QixvQkFBUSxDQUFDcUIsVUFBVSxDQUFDbUMsZ0JBQWdCLEVBQUM7UUFDbkUsSUFBSSxDQUFDMUMsWUFBWSxDQUFDLElBQUksQ0FBQzJDLGFBQWEsQ0FBQ3pDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBQyxHQUFHLENBQUM7TUFDeEQ7SUFHSixDQUFDLENBQUNBLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQzs7SUFFYjtJQUNBLElBQUksQ0FBQ0MsSUFBSSxDQUFDdUIsRUFBRSxDQUFDLG1CQUFtQixFQUFDLFVBQVNrQixLQUFLLEVBQUM7TUFDNUN0RCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxvQkFBb0IsR0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNtRCxLQUFLLENBQUMsQ0FBQztNQUN2RCxJQUFJQyxNQUFNLEdBQUdELEtBQUs7TUFDbEIsSUFBSSxDQUFDN0QsZ0JBQWdCLENBQUN5QyxJQUFJLENBQUNxQixNQUFNLENBQUM7SUFDdEMsQ0FBQyxDQUFDM0MsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0lBRWIsSUFBSSxDQUFDQyxJQUFJLENBQUN1QixFQUFFLENBQUMscUJBQXFCLEVBQUMsVUFBU2tCLEtBQUssRUFBQztNQUM5Q3RELE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHNCQUFzQixHQUFFcUQsS0FBSyxDQUFDO01BQzFDLElBQUlDLE1BQU0sR0FBR0QsS0FBSztNQUNsQixLQUFJLElBQUl6QixDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUMsSUFBSSxDQUFDcEMsZ0JBQWdCLENBQUNhLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO1FBQzNDLElBQUcsSUFBSSxDQUFDcEMsZ0JBQWdCLENBQUNvQyxDQUFDLENBQUMsQ0FBQzJCLE1BQU0sSUFBRUQsTUFBTSxFQUFDO1VBQ3ZDLElBQUksQ0FBQzlELGdCQUFnQixDQUFDZ0UsTUFBTSxDQUFDNUIsQ0FBQyxFQUFDLENBQUMsQ0FBQztRQUNyQztNQUNKO0lBQ0osQ0FBQyxDQUFDakIsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0VBRWpCLENBQUM7RUFFRDhDLEtBQUssV0FBQUEsTUFBQSxFQUFJLENBRVQsQ0FBQztFQUVEO0VBQ0EvQyxtQkFBbUIsV0FBQUEsb0JBQUEsRUFBRTtJQUNqQjtJQUNBLElBQUcsSUFBSSxDQUFDTixjQUFjLEdBQUcsQ0FBQyxFQUFDO01BQ3ZCTCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxjQUFjLENBQUM7TUFDM0I7TUFDQTtNQUNBLElBQUksQ0FBQ1gsU0FBUyxHQUFHLElBQUk7TUFDckIsSUFBRyxJQUFJLENBQUNELG9CQUFvQixJQUFFTyxvQkFBUSxDQUFDcUIsVUFBVSxDQUFDQyxTQUFTLEVBQUM7UUFDeEQsSUFBSSxDQUFDckMsS0FBSyxDQUFDc0MsTUFBTSxHQUFHLElBQUk7TUFDNUI7TUFFQSxJQUFHWCxZQUFZLEVBQUM7UUFDWjtRQUNBbkMsRUFBRSxDQUFDMkUsV0FBVyxDQUFDVyxJQUFJLENBQUMsSUFBSSxDQUFDbEQsYUFBYSxDQUFDO01BQzNDOztNQUdFO01BQ0YsSUFBSW1ELFNBQVMsR0FBRyxJQUFJLENBQUN2RSxvQkFBb0I7TUFDekMsSUFBSSxDQUFDd0IsSUFBSSxDQUFDQyxNQUFNLENBQUNDLElBQUksQ0FBQyxjQUFjLEVBQUM2QyxTQUFTLENBQUM7TUFFL0M7SUFDSjs7SUFFQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBOztJQUdBLElBQUlDLFNBQVMsR0FBRyxJQUFJLENBQUMxRSxVQUFVLENBQUMsSUFBSSxDQUFDQSxVQUFVLENBQUNtQixNQUFNLEdBQUMsSUFBSSxDQUFDRCxjQUFjLEdBQUMsQ0FBQyxDQUFDO0lBQzdFd0QsU0FBUyxDQUFDMUMsTUFBTSxHQUFHLElBQUk7SUFDdkIsSUFBSSxDQUFDeEIsYUFBYSxDQUFDdUMsSUFBSSxDQUFDMkIsU0FBUyxDQUFDO0lBQ2xDLElBQUksQ0FBQ3BELGFBQWEsR0FBR3BDLEVBQUUsQ0FBQzJFLFdBQVcsQ0FBQ0MsSUFBSSxDQUFDNUUsRUFBRSxDQUFDNkUsR0FBRyxDQUFDQyxHQUFHLENBQUMsNEJBQTRCLENBQUMsQ0FBQztJQUNsRixLQUFJLElBQUl0QixDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUMsSUFBSSxDQUFDbEMsYUFBYSxDQUFDVyxNQUFNLEdBQUMsQ0FBQyxFQUFDdUIsQ0FBQyxFQUFFLEVBQUM7TUFDdEMsSUFBSWdDLFNBQVMsR0FBRyxJQUFJLENBQUNsRSxhQUFhLENBQUNrQyxDQUFDLENBQUM7TUFDckMsSUFBSWlDLElBQUksR0FBR0QsU0FBUyxDQUFDRSxDQUFDLEdBQUksSUFBSSxDQUFDM0UsVUFBVSxHQUFHLEdBQUk7TUFDaEQsSUFBSTRFLE1BQU0sR0FBRzNGLEVBQUUsQ0FBQzRGLE1BQU0sQ0FBQyxHQUFHLEVBQUU1RixFQUFFLENBQUM2RixFQUFFLENBQUNKLElBQUksRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDO01BQzlDRCxTQUFTLENBQUNqQixTQUFTLENBQUNvQixNQUFNLENBQUM7SUFDbkM7SUFFQSxJQUFJLENBQUMzRCxjQUFjLEVBQUU7SUFDckIsSUFBSSxDQUFDSyxZQUFZLENBQUMsSUFBSSxDQUFDQyxtQkFBbUIsQ0FBQ0MsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFDLEdBQUcsQ0FBQztFQUM5RCxDQUFDO0VBRUQ7RUFDQXVELFFBQVEsV0FBQUEsU0FBQSxFQUFFO0lBQ04sSUFBSSxDQUFDaEYsVUFBVSxDQUFDaUYsSUFBSSxDQUFDLFVBQVNMLENBQUMsRUFBQ00sQ0FBQyxFQUFDO01BQzlCLElBQUlDLENBQUMsR0FBR1AsQ0FBQyxDQUFDdEMsWUFBWSxDQUFDLE1BQU0sQ0FBQyxDQUFDckIsU0FBUztNQUN4QyxJQUFJbUUsQ0FBQyxHQUFHRixDQUFDLENBQUM1QyxZQUFZLENBQUMsTUFBTSxDQUFDLENBQUNyQixTQUFTO01BRXhDLElBQUlrRSxDQUFDLENBQUNFLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSUQsQ0FBQyxDQUFDQyxjQUFjLENBQUMsT0FBTyxDQUFDLEVBQUU7UUFDeEQsT0FBUUQsQ0FBQyxDQUFDRSxLQUFLLEdBQUNILENBQUMsQ0FBQ0csS0FBSztNQUMzQjtNQUNBLElBQUlILENBQUMsQ0FBQ0UsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUNELENBQUMsQ0FBQ0MsY0FBYyxDQUFDLE1BQU0sQ0FBQyxFQUFFO1FBQ3ZELE9BQU8sQ0FBQyxDQUFDO01BQ2I7TUFDQSxJQUFJLENBQUNGLENBQUMsQ0FBQ0UsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJRCxDQUFDLENBQUNDLGNBQWMsQ0FBQyxNQUFNLENBQUMsRUFBRTtRQUN2RCxPQUFPLENBQUM7TUFDWjtNQUNBLElBQUlGLENBQUMsQ0FBQ0UsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJRCxDQUFDLENBQUNDLGNBQWMsQ0FBQyxNQUFNLENBQUMsRUFBRTtRQUN0RCxPQUFRRCxDQUFDLENBQUNHLElBQUksR0FBQ0osQ0FBQyxDQUFDSSxJQUFJO01BQ3pCO0lBQ0osQ0FBQyxDQUFDO0lBQ0Y7SUFDQTtJQUNBO0lBQ0EsSUFBSUMsT0FBTyxHQUFHLElBQUk7SUFDbEJDLFVBQVUsQ0FBQyxZQUFVO01BQ2pCO01BQ0EsSUFBSWIsQ0FBQyxHQUFHLElBQUksQ0FBQzVFLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQzRFLENBQUM7TUFDNUIvRCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxTQUFTLEdBQUU4RCxDQUFDLENBQUM7TUFDekIsS0FBSyxJQUFJbEMsQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxHQUFHLElBQUksQ0FBQzFDLFVBQVUsQ0FBQ21CLE1BQU0sRUFBRXVCLENBQUMsRUFBRSxFQUFFO1FBQzdDLElBQUlFLElBQUksR0FBRyxJQUFJLENBQUM1QyxVQUFVLENBQUMwQyxDQUFDLENBQUM7UUFDN0JFLElBQUksQ0FBQzhDLE1BQU0sR0FBR2hELENBQUMsQ0FBQyxDQUFDO1FBQ2pCRSxJQUFJLENBQUNnQyxDQUFDLEdBQUdBLENBQUMsR0FBR2hDLElBQUksQ0FBQytDLEtBQUssR0FBRyxHQUFHLEdBQUdqRCxDQUFDO01BQ3JDO0lBQ0osQ0FBQyxDQUFDakIsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFK0QsT0FBTyxDQUFDO0VBRzFCLENBQUM7RUFHRHBFLFFBQVEsV0FBQUEsU0FBQ1IsSUFBSSxFQUFDO0lBQ2QsSUFBSUEsSUFBSSxFQUFFO01BQ0ZBLElBQUksQ0FBQ3FFLElBQUksQ0FBQyxVQUFVRSxDQUFDLEVBQUVDLENBQUMsRUFBRTtRQUN0QixJQUFJRCxDQUFDLENBQUNFLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSUQsQ0FBQyxDQUFDQyxjQUFjLENBQUMsT0FBTyxDQUFDLEVBQUU7VUFDeEQsT0FBT0QsQ0FBQyxDQUFDRSxLQUFLLEdBQUdILENBQUMsQ0FBQ0csS0FBSztRQUM1QjtRQUNBLElBQUlILENBQUMsQ0FBQ0UsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUNELENBQUMsQ0FBQ0MsY0FBYyxDQUFDLE1BQU0sQ0FBQyxFQUFFO1VBQ3ZELE9BQU8sQ0FBQyxDQUFDO1FBQ2I7UUFDQSxJQUFJLENBQUNGLENBQUMsQ0FBQ0UsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJRCxDQUFDLENBQUNDLGNBQWMsQ0FBQyxNQUFNLENBQUMsRUFBRTtVQUN2RCxPQUFPLENBQUM7UUFDWjtRQUNBLElBQUlGLENBQUMsQ0FBQ0UsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJRCxDQUFDLENBQUNDLGNBQWMsQ0FBQyxNQUFNLENBQUMsRUFBRTtVQUN0RCxPQUFPRCxDQUFDLENBQUNHLElBQUksR0FBR0osQ0FBQyxDQUFDSSxJQUFJO1FBQzFCO01BQ0osQ0FBQyxDQUFDO0lBQ047SUFDRjtJQUNBLElBQUksQ0FBQ3ZGLFVBQVUsR0FBRyxFQUFFO0lBQ3BCLEtBQUksSUFBSTBDLENBQUMsR0FBQyxDQUFDLEVBQUNBLENBQUMsR0FBQyxFQUFFLEVBQUNBLENBQUMsRUFBRSxFQUFDO01BRW5CLElBQUlFLElBQUksR0FBRzFELEVBQUUsQ0FBQzJELFdBQVcsQ0FBQyxJQUFJLENBQUNyRCxXQUFXLENBQUM7TUFDM0NvRCxJQUFJLENBQUNnRCxLQUFLLEdBQUMsR0FBRztNQUNkaEQsSUFBSSxDQUFDakIsTUFBTSxHQUFHLElBQUksQ0FBQ0QsSUFBSSxDQUFDQyxNQUFNO01BQzlCO01BQ0FpQixJQUFJLENBQUNnQyxDQUFDLEdBQUdoQyxJQUFJLENBQUMrQyxLQUFLLEdBQUcsR0FBRyxHQUFJLENBQUMsR0FBSSxHQUFJLENBQUMsRUFBRyxHQUFHL0MsSUFBSSxDQUFDK0MsS0FBSyxHQUFHLEdBQUcsR0FBRyxDQUFDO01BQ2pFO01BQ0EvQyxJQUFJLENBQUNzQyxDQUFDLEdBQUcsQ0FBQyxHQUFHO01BQ2J0QyxJQUFJLENBQUNaLE1BQU0sR0FBRyxLQUFLO01BRW5CWSxJQUFJLENBQUNOLFlBQVksQ0FBQyxNQUFNLENBQUMsQ0FBQ1EsU0FBUyxDQUFDbEMsSUFBSSxDQUFDOEIsQ0FBQyxDQUFDLEVBQUNqQyxvQkFBUSxDQUFDcUIsVUFBVSxDQUFDQyxTQUFTLENBQUM7TUFDMUU7TUFDQSxJQUFJLENBQUMvQixVQUFVLENBQUMrQyxJQUFJLENBQUNILElBQUksQ0FBQztNQUMxQixJQUFJLENBQUMzQyxVQUFVLEdBQUcyQyxJQUFJLENBQUMrQyxLQUFLO0lBQzlCOztJQUVBO0lBQ0EsSUFBSSxDQUFDdkYsV0FBVyxHQUFHLEVBQUU7SUFDckIsS0FBSSxJQUFJc0MsQ0FBQyxHQUFDLENBQUMsRUFBQ0EsQ0FBQyxHQUFDLENBQUMsRUFBQ0EsQ0FBQyxFQUFFLEVBQUM7TUFDbEIsSUFBSW1ELE9BQU8sR0FBRzNHLEVBQUUsQ0FBQzJELFdBQVcsQ0FBQyxJQUFJLENBQUNyRCxXQUFXLENBQUM7TUFDOUNxRyxPQUFPLENBQUNELEtBQUssR0FBQyxHQUFHO01BQ2pCQyxPQUFPLENBQUNDLFFBQVEsR0FBRyxJQUFJLENBQUNuRyxvQkFBb0IsQ0FBQ21HLFFBQVE7TUFDckQ7TUFDQTtNQUNBLElBQUdwRCxDQUFDLElBQUUsQ0FBQyxFQUFDO1FBRUptRCxPQUFPLENBQUNqQixDQUFDLEdBQUdpQixPQUFPLENBQUNqQixDQUFDLEdBQUdpQixPQUFPLENBQUNGLEtBQUssR0FBQyxHQUFHO01BQzdDLENBQUMsTUFBSyxJQUFHakQsQ0FBQyxJQUFFLENBQUMsRUFBQztRQUNWbUQsT0FBTyxDQUFDakIsQ0FBQyxHQUFHaUIsT0FBTyxDQUFDakIsQ0FBQyxHQUFHaUIsT0FBTyxDQUFDRixLQUFLLEdBQUMsR0FBRztNQUM3Qzs7TUFHQTtNQUNBO01BQ0FFLE9BQU8sQ0FBQ2xFLE1BQU0sR0FBRyxJQUFJLENBQUNELElBQUksQ0FBQ0MsTUFBTTtNQUNqQztNQUNBLElBQUksQ0FBQ3ZCLFdBQVcsQ0FBQzJDLElBQUksQ0FBQzhDLE9BQU8sQ0FBQztJQUNoQztFQUVGLENBQUM7RUFFRDtFQUNBRSxxQkFBcUIsV0FBQUEsc0JBQUEsRUFBRTtJQUNuQixLQUFJLElBQUlyRCxDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUMsSUFBSSxDQUFDMUMsVUFBVSxDQUFDbUIsTUFBTSxFQUFDdUIsQ0FBQyxFQUFFLEVBQUM7TUFDckMsSUFBSUUsSUFBSSxHQUFHLElBQUksQ0FBQzVDLFVBQVUsQ0FBQzBDLENBQUMsQ0FBQztNQUM3QixJQUFHRSxJQUFJLENBQUNzQyxDQUFDLElBQUUsQ0FBQyxHQUFHLEVBQUM7UUFDWnRDLElBQUksQ0FBQ3NDLENBQUMsR0FBRyxDQUFDLEdBQUc7TUFDakI7SUFDSjtFQUNKLENBQUM7RUFDRDtFQUNBaEIsYUFBYSxXQUFBQSxjQUFBLEVBQUU7SUFDWDtJQUNBLElBQUk4QixXQUFXLEdBQUksSUFBSSxDQUFDaEcsVUFBVSxDQUFDLElBQUksQ0FBQ0EsVUFBVSxDQUFDbUIsTUFBTSxHQUFDLENBQUMsQ0FBQyxDQUFDeUQsQ0FBQztJQUM5RCxLQUFJLElBQUlsQyxDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUMsSUFBSSxDQUFDckMsZ0JBQWdCLENBQUNjLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO01BQzNDLElBQUlFLElBQUksR0FBRzFELEVBQUUsQ0FBQzJELFdBQVcsQ0FBQyxJQUFJLENBQUNyRCxXQUFXLENBQUM7TUFDM0NvRCxJQUFJLENBQUNnRCxLQUFLLEdBQUMsR0FBRztNQUNkaEQsSUFBSSxDQUFDakIsTUFBTSxHQUFHLElBQUksQ0FBQ0QsSUFBSSxDQUFDQyxNQUFNO01BRTlCaUIsSUFBSSxDQUFDZ0MsQ0FBQyxHQUFHb0IsV0FBVyxHQUFJLENBQUN0RCxDQUFDLEdBQUMsQ0FBQyxJQUFFLElBQUksQ0FBQ3pDLFVBQVUsR0FBRyxHQUFJO01BQ3BEMkMsSUFBSSxDQUFDc0MsQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFOztNQUVmO01BQ0F0QyxJQUFJLENBQUNOLFlBQVksQ0FBQyxNQUFNLENBQUMsQ0FBQ1EsU0FBUyxDQUFDLElBQUksQ0FBQ3pDLGdCQUFnQixDQUFDcUMsQ0FBQyxDQUFDLEVBQUNqQyxvQkFBUSxDQUFDcUIsVUFBVSxDQUFDQyxTQUFTLENBQUM7TUFDM0ZhLElBQUksQ0FBQ1osTUFBTSxHQUFHLElBQUk7TUFDbEIsSUFBSSxDQUFDaEMsVUFBVSxDQUFDK0MsSUFBSSxDQUFDSCxJQUFJLENBQUM7SUFDOUI7SUFFQSxJQUFJLENBQUNvQyxRQUFRLEVBQUU7SUFDZjtJQUNBLElBQUksQ0FBQ3pELFlBQVksQ0FBQyxJQUFJLENBQUN3RSxxQkFBcUIsQ0FBQ3RFLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBQyxDQUFDLENBQUM7RUFFOUQsQ0FBQztFQUVEd0UsV0FBVyxXQUFBQSxZQUFDN0QsU0FBUyxFQUFDOEQsV0FBVyxFQUFDO0lBQzlCLElBQUdBLFdBQVcsQ0FBQy9FLE1BQU0sSUFBRSxDQUFDLEVBQUM7TUFDckI7SUFDSjs7SUFFQTtBQUNSO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtJQUNRO0lBQ0EsSUFBSWdGLFlBQVksR0FBRyxFQUFFO0lBQ3JCLEtBQUksSUFBSXpELENBQUMsR0FBQyxDQUFDLEVBQUNBLENBQUMsR0FBQ3dELFdBQVcsQ0FBQy9FLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO01BQ2pDLEtBQUksSUFBSTBELENBQUMsR0FBQyxDQUFDLEVBQUNBLENBQUMsR0FBQyxJQUFJLENBQUNwRyxVQUFVLENBQUNtQixNQUFNLEVBQUNpRixDQUFDLEVBQUUsRUFBQztRQUNyQyxJQUFJQyxPQUFPLEdBQUcsSUFBSSxDQUFDckcsVUFBVSxDQUFDb0csQ0FBQyxDQUFDLENBQUM5RCxZQUFZLENBQUMsTUFBTSxDQUFDLENBQUMrRCxPQUFPO1FBQzdELElBQUdBLE9BQU8sSUFBRUgsV0FBVyxDQUFDeEQsQ0FBQyxDQUFDLENBQUMyQixNQUFNLEVBQUM7VUFDOUJ4RCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxrQkFBa0IsR0FBQ3VGLE9BQU8sQ0FBQztVQUN2QztVQUNBLElBQUksQ0FBQ3JHLFVBQVUsQ0FBQ29HLENBQUMsQ0FBQyxDQUFDRSxnQkFBZ0IsQ0FBQyxJQUFJLENBQUM7VUFDekNILFlBQVksQ0FBQ3BELElBQUksQ0FBQyxJQUFJLENBQUMvQyxVQUFVLENBQUNvRyxDQUFDLENBQUMsQ0FBQztVQUNyQyxJQUFJLENBQUNwRyxVQUFVLENBQUNzRSxNQUFNLENBQUM4QixDQUFDLEVBQUMsQ0FBQyxDQUFDO1FBQy9CO01BQ0o7SUFDSjtJQUVBLElBQUksQ0FBQ0csb0JBQW9CLENBQUNuRSxTQUFTLEVBQUMrRCxZQUFZLENBQUM7SUFDakQsSUFBSSxDQUFDSyxXQUFXLEVBQUU7RUFFdEIsQ0FBQztFQUVEO0VBQ0F0RSxZQUFZLFdBQUFBLGFBQUNFLFNBQVMsRUFBQztJQUNuQixJQUFJQyxnQkFBZ0IsR0FBRyxJQUFJLENBQUNYLElBQUksQ0FBQ0MsTUFBTSxDQUFDVyxZQUFZLENBQUMsV0FBVyxDQUFDO0lBQ2pFLElBQUlDLFlBQVksR0FBR0YsZ0JBQWdCLENBQUNHLDBCQUEwQixDQUFDSixTQUFTLENBQUM7SUFDekUsSUFBSXFFLFFBQVEsR0FBR2xFLFlBQVksQ0FBQ2tFLFFBQVE7SUFDcEMsS0FBSSxJQUFJL0QsQ0FBQyxHQUFDLENBQUMsRUFBQ0EsQ0FBQyxHQUFDK0QsUUFBUSxDQUFDdEYsTUFBTSxFQUFDdUIsQ0FBQyxFQUFFLEVBQUM7TUFDOUIsSUFBSUUsSUFBSSxHQUFHNkQsUUFBUSxDQUFDL0QsQ0FBQyxDQUFDO01BQ3RCRSxJQUFJLENBQUM4RCxPQUFPLEVBQUU7SUFDbEI7SUFDQW5FLFlBQVksQ0FBQ29FLGlCQUFpQixDQUFDLElBQUksQ0FBQztFQUN4QyxDQUFDO0VBQ0Q7RUFDQUMsWUFBWSxXQUFBQSxhQUFDakUsS0FBSyxFQUFDO0lBQ2YsSUFBR0EsS0FBSyxDQUFDeEIsTUFBTSxJQUFFLENBQUMsRUFBQztNQUNmO0lBQ0o7SUFDQXdCLEtBQUssQ0FBQ3NDLElBQUksQ0FBQyxVQUFTTCxDQUFDLEVBQUNNLENBQUMsRUFBQztNQUNwQixJQUFJQyxDQUFDLEdBQUdQLENBQUMsQ0FBQ3RDLFlBQVksQ0FBQyxNQUFNLENBQUMsQ0FBQ3JCLFNBQVM7TUFDeEMsSUFBSW1FLENBQUMsR0FBR0YsQ0FBQyxDQUFDNUMsWUFBWSxDQUFDLE1BQU0sQ0FBQyxDQUFDckIsU0FBUztNQUV4QyxJQUFJa0UsQ0FBQyxDQUFDRSxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUlELENBQUMsQ0FBQ0MsY0FBYyxDQUFDLE9BQU8sQ0FBQyxFQUFFO1FBQ3hELE9BQU9ELENBQUMsQ0FBQ0UsS0FBSyxHQUFHSCxDQUFDLENBQUNHLEtBQUs7TUFDNUI7TUFDQSxJQUFJSCxDQUFDLENBQUNFLGNBQWMsQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDRCxDQUFDLENBQUNDLGNBQWMsQ0FBQyxNQUFNLENBQUMsRUFBRTtRQUN2RCxPQUFPLENBQUMsQ0FBQztNQUNiO01BQ0EsSUFBSSxDQUFDRixDQUFDLENBQUNFLGNBQWMsQ0FBQyxNQUFNLENBQUMsSUFBSUQsQ0FBQyxDQUFDQyxjQUFjLENBQUMsTUFBTSxDQUFDLEVBQUU7UUFDdkQsT0FBTyxDQUFDO01BQ1o7TUFDQSxJQUFJRixDQUFDLENBQUNFLGNBQWMsQ0FBQyxNQUFNLENBQUMsSUFBSUQsQ0FBQyxDQUFDQyxjQUFjLENBQUMsTUFBTSxDQUFDLEVBQUU7UUFDdEQsT0FBT0QsQ0FBQyxDQUFDRyxJQUFJLEdBQUdKLENBQUMsQ0FBQ0ksSUFBSTtNQUMxQjtJQUNKLENBQUMsQ0FBQztFQUNOLENBQUM7RUFFRHZDLHlCQUF5QixXQUFBQSwwQkFBQ1QsWUFBWSxFQUFDSSxLQUFLLEVBQUNrRSxPQUFPLEVBQUM7SUFDbER0RSxZQUFZLENBQUNvRSxpQkFBaUIsQ0FBQyxJQUFJLENBQUM7O0lBRXBDO0lBQ0E7SUFDQSxLQUFJLElBQUlqRSxDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUNDLEtBQUssQ0FBQ3hCLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO01BQzNCLElBQUlFLElBQUksR0FBR0QsS0FBSyxDQUFDRCxDQUFDLENBQUM7TUFDbkJILFlBQVksQ0FBQ3VFLFFBQVEsQ0FBQ2xFLElBQUksRUFBQyxHQUFHLEdBQUNGLENBQUMsQ0FBQyxFQUFDO0lBQ3RDOztJQUVBO0lBQ0E7SUFDQSxJQUFJcUUsTUFBTSxHQUFHcEUsS0FBSyxDQUFDeEIsTUFBTSxHQUFHLENBQUM7SUFDN0I7SUFDQSxLQUFJLElBQUl1QixDQUFDLEdBQUMsQ0FBQyxFQUFDQSxDQUFDLEdBQUNDLEtBQUssQ0FBQ3hCLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO01BQzlCLElBQUlzRSxRQUFRLEdBQUd6RSxZQUFZLENBQUMwRSxXQUFXLEVBQUUsQ0FBQ3ZFLENBQUMsQ0FBQztNQUM1QyxJQUFJa0MsQ0FBQyxHQUFHLENBQUNsQyxDQUFDLEdBQUdxRSxNQUFNLElBQUksRUFBRTtNQUN6QixJQUFJN0IsQ0FBQyxHQUFHOEIsUUFBUSxDQUFDOUIsQ0FBQyxHQUFDMkIsT0FBTyxDQUFDLENBQUM7TUFDNUI7TUFDQUcsUUFBUSxDQUFDRSxRQUFRLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQztNQUMzQkYsUUFBUSxDQUFDRyxXQUFXLENBQUN2QyxDQUFDLEVBQUNNLENBQUMsQ0FBQztJQUUxQjtFQUNILENBQUM7RUFDRDtFQUNBO0VBQ0FxQixvQkFBb0IsV0FBQUEscUJBQUNuRSxTQUFTLEVBQUMrRCxZQUFZLEVBQUM7SUFDeEMsSUFBR0EsWUFBWSxDQUFDaEYsTUFBTSxJQUFFLENBQUMsRUFBQztNQUN0QjtJQUNKO0lBQ0E7SUFDRCxJQUFJLENBQUN5RixZQUFZLENBQUNULFlBQVksQ0FBQztJQUMvQjtJQUNBLElBQUk5RCxnQkFBZ0IsR0FBRyxJQUFJLENBQUNYLElBQUksQ0FBQ0MsTUFBTSxDQUFDVyxZQUFZLENBQUMsV0FBVyxDQUFDO0lBQ2pFO0lBQ0EsSUFBSUMsWUFBWSxHQUFHRixnQkFBZ0IsQ0FBQ0csMEJBQTBCLENBQUNKLFNBQVMsQ0FBQztJQUN6RSxJQUFJLENBQUNZLHlCQUF5QixDQUFDVCxZQUFZLEVBQUM0RCxZQUFZLEVBQUMsR0FBRyxDQUFDO0lBQzdEO0VBRUgsQ0FBQztFQUVEO0VBQ0FLLFdBQVcsV0FBQUEsWUFBQSxFQUFFO0lBRVQsSUFBSVksU0FBUyxHQUFHLElBQUksQ0FBQ3BILFVBQVUsQ0FBQ21CLE1BQU0sR0FBRyxDQUFDO0lBQzFDO0lBQ0EsS0FBSSxJQUFJdUIsQ0FBQyxHQUFDLENBQUMsRUFBQ0EsQ0FBQyxHQUFDLElBQUksQ0FBQzFDLFVBQVUsQ0FBQ21CLE1BQU0sRUFBQ3VCLENBQUMsRUFBRSxFQUFDO01BQ3JDLElBQUlzRSxRQUFRLEdBQUcsSUFBSSxDQUFDaEgsVUFBVSxDQUFDMEMsQ0FBQyxDQUFDO01BQ2pDLElBQUlrQyxDQUFDLEdBQUcsQ0FBQ2xDLENBQUMsR0FBRzBFLFNBQVMsS0FBRyxJQUFJLENBQUNuSCxVQUFVLEdBQUcsR0FBRyxDQUFDO01BQy9DK0csUUFBUSxDQUFDRyxXQUFXLENBQUN2QyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUM7SUFDakM7RUFFSixDQUFDO0VBRUR5QyxpQkFBaUIsV0FBQUEsa0JBQUNDLFNBQVMsRUFBQztJQUN4QnpHLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLG9CQUFvQixHQUFDd0csU0FBUyxDQUFDO0lBRTNDLElBQUdBLFNBQVMsSUFBRSxFQUFFLEVBQUM7TUFDYjtJQUNKO0lBRUEsUUFBT0EsU0FBUztNQUNaLEtBQUtDLFVBQVUsQ0FBQ0MsR0FBRyxDQUFDQyxJQUFJO1FBQ3BCO01BQ0osS0FBS0YsVUFBVSxVQUFPLENBQUNFLElBQUk7UUFDbkIsSUFBR3BHLFlBQVksRUFBQztVQUNabkMsRUFBRSxDQUFDMkUsV0FBVyxDQUFDQyxJQUFJLENBQUM1RSxFQUFFLENBQUM2RSxHQUFHLENBQUNDLEdBQUcsQ0FBQywyQkFBMkIsQ0FBQyxDQUFDO1FBQy9EO1FBQ0w7SUFBSztFQUVqQixDQUFDO0VBQ0Q7RUFDQTBELGFBQWEsV0FBQUEsY0FBQ3ZELEtBQUssRUFBQ3dELFVBQVUsRUFBQztJQUMzQixRQUFPQSxVQUFVO01BQ2IsS0FBSyxZQUFZO1FBQ2I5RyxPQUFPLENBQUNDLEdBQUcsQ0FBQyxZQUFZLENBQUM7UUFDekJMLG9CQUFRLENBQUNDLE1BQU0sQ0FBQ2tILGVBQWUsQ0FBQ0MsVUFBVSxDQUFDQyxJQUFJLENBQUM7UUFDaEQsSUFBSSxDQUFDcEksS0FBSyxDQUFDc0MsTUFBTSxHQUFHLEtBQUs7UUFDekIsSUFBR1gsWUFBWSxFQUFDO1VBQ1puQyxFQUFFLENBQUMyRSxXQUFXLENBQUNDLElBQUksQ0FBQzVFLEVBQUUsQ0FBQzZFLEdBQUcsQ0FBQ0MsR0FBRyxDQUFDLHVDQUF1QyxDQUFDLENBQUM7UUFDM0U7UUFDRDtNQUNKLEtBQUssY0FBYztRQUNmbkQsT0FBTyxDQUFDQyxHQUFHLENBQUMsY0FBYyxDQUFDO1FBQzNCTCxvQkFBUSxDQUFDQyxNQUFNLENBQUNrSCxlQUFlLENBQUNDLFVBQVUsQ0FBQ0UsT0FBTyxDQUFDO1FBQ25ELElBQUksQ0FBQ3JJLEtBQUssQ0FBQ3NDLE1BQU0sR0FBRyxLQUFLO1FBQ3pCLElBQUdYLFlBQVksRUFBQztVQUNabkMsRUFBRSxDQUFDMkUsV0FBVyxDQUFDQyxJQUFJLENBQUM1RSxFQUFFLENBQUM2RSxHQUFHLENBQUNDLEdBQUcsQ0FBQyxtQ0FBbUMsQ0FBQyxDQUFDO1FBQ3ZFO1FBQ0E7TUFDSixLQUFLLFlBQVk7UUFBRztRQUNoQnZELG9CQUFRLENBQUNDLE1BQU0sQ0FBQ3NILGtCQUFrQixDQUFDLEVBQUUsRUFBQyxJQUFJLENBQUM7UUFDM0MsSUFBSSxDQUFDcEksY0FBYyxDQUFDb0MsTUFBTSxHQUFHLEtBQUs7UUFDbEM7TUFDSixLQUFLLFVBQVU7UUFBSTtRQUNmO1FBQ0EsSUFBRyxJQUFJLENBQUMxQixnQkFBZ0IsQ0FBQ2EsTUFBTSxJQUFFLENBQUMsRUFBQztVQUNoQyxJQUFJLENBQUN0QixTQUFTLENBQUNvSSxNQUFNLEdBQUMsT0FBTztVQUM3QnhDLFVBQVUsQ0FBQyxZQUFVO1lBQ2pCLElBQUksQ0FBQzVGLFNBQVMsQ0FBQ29JLE1BQU0sR0FBQyxFQUFFO1VBQzVCLENBQUMsQ0FBQ3hHLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxJQUFJLENBQUM7UUFDdEI7UUFDQWhCLG9CQUFRLENBQUNDLE1BQU0sQ0FBQ3dILGdCQUFnQixDQUFDLElBQUksQ0FBQzVILGdCQUFnQixFQUFDLFVBQVM2SCxHQUFHLEVBQUN2SCxJQUFJLEVBQUM7VUFFdEUsSUFBR3VILEdBQUcsRUFBQztZQUNIdEgsT0FBTyxDQUFDQyxHQUFHLENBQUMsbUJBQW1CLEdBQUNxSCxHQUFHLENBQUM7WUFDcEN0SCxPQUFPLENBQUNDLEdBQUcsQ0FBQyxrQkFBa0IsR0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUNKLElBQUksQ0FBQyxDQUFDO1lBQ3BELElBQUcsSUFBSSxDQUFDZixTQUFTLENBQUNvSSxNQUFNLElBQUUsRUFBRSxFQUFDO2NBQ3pCLElBQUksQ0FBQ3BJLFNBQVMsQ0FBQ29JLE1BQU0sR0FBR3JILElBQUksQ0FBQ3dILEdBQUc7Y0FDaEMzQyxVQUFVLENBQUMsWUFBVTtnQkFDakIsSUFBSSxDQUFDNUYsU0FBUyxDQUFDb0ksTUFBTSxHQUFDLEVBQUU7Y0FDNUIsQ0FBQyxDQUFDeEcsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLElBQUksQ0FBQztZQUN2Qjs7WUFFQTtZQUNBLEtBQUksSUFBSWlCLENBQUMsR0FBQyxDQUFDLEVBQUNBLENBQUMsR0FBQyxJQUFJLENBQUMxQyxVQUFVLENBQUNtQixNQUFNLEVBQUN1QixDQUFDLEVBQUUsRUFBQztjQUNyQyxJQUFJRSxJQUFJLEdBQUcsSUFBSSxDQUFDNUMsVUFBVSxDQUFDMEMsQ0FBQyxDQUFDO2NBQzdCRSxJQUFJLENBQUNoQixJQUFJLENBQUMsaUJBQWlCLENBQUM7WUFDaEM7WUFDQSxJQUFJLENBQUN0QixnQkFBZ0IsR0FBRyxFQUFFO1VBQzdCLENBQUMsTUFBSTtZQUNEO1lBQ0FPLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHFCQUFxQixHQUFDQyxJQUFJLENBQUNDLFNBQVMsQ0FBQ0osSUFBSSxDQUFDLENBQUM7WUFDdkQsSUFBSSxDQUFDaEIsY0FBYyxDQUFDb0MsTUFBTSxHQUFHLEtBQUs7WUFDbEM7WUFDQTtZQUNBO1lBQ0EsSUFBSSxDQUFDcUYsaUJBQWlCLENBQUN6RyxJQUFJLENBQUN5SCxTQUFTLENBQUNaLElBQUksQ0FBQztZQUMzQyxJQUFJLENBQUN4QixXQUFXLENBQUNyRixJQUFJLENBQUMwSCxPQUFPLEVBQUMsSUFBSSxDQUFDaEksZ0JBQWdCLENBQUM7WUFDcEQsSUFBSSxDQUFDQSxnQkFBZ0IsR0FBRyxFQUFFO1VBRTlCO1FBRUosQ0FBQyxDQUFDbUIsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ2I7UUFDQTtNQUNKLEtBQUssU0FBUztRQUNWO01BQ0w7UUFDSTtJQUFLO0VBRWpCO0FBR0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbXlnbG9iYWwgZnJvbSBcIi4uLy4uL215Z29sYmFsLmpzXCJcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgZ2FtZWluZ1VJOiBjYy5Ob2RlLFxyXG4gICAgICAgIGNhcmRfcHJlZmFiOmNjLlByZWZhYixcclxuICAgICAgICByb2JVSTpjYy5Ob2RlLFxyXG4gICAgICAgIGJvdHRvbV9jYXJkX3Bvc19ub2RlOmNjLk5vZGUsXHJcbiAgICAgICAgcGxheWluZ1VJX25vZGU6Y2MuTm9kZSxcclxuICAgICAgICB0aXBzTGFiZWw6Y2MuTGFiZWwsIC8v546p5a625Ye654mM5LiN5ZCI5rOV55qEdGlwc1xyXG4gICAgXHJcbiAgICB9LFxyXG5cclxuICAgIG9uTG9hZCAoKSB7XHJcbiAgICAgICAgLy/oh6rlt7HniYzliJfooaggXHJcbiAgICAgICAgdGhpcy5jYXJkc19ub2RzID0gW11cclxuICAgICAgICB0aGlzLmNhcmRfd2lkdGggPSAwXHJcbiAgICAgICAgLy/lvZPliY3lj6/ku6XmiqLlnLDkuLvnmoRhY2NvdW50aWRcclxuICAgICAgICB0aGlzLnJvYl9wbGF5ZXJfYWNjb3VudGlkID0gMFxyXG4gICAgICAgIC8v5Y+R54mM5Yqo55S75piv5ZCm57uT5p2fXHJcbiAgICAgICAgdGhpcy5mYXBhaV9lbmQgPSBmYWxzZVxyXG4gICAgICAgIC8v5bqV54mM5pWw57uEXHJcbiAgICAgICAgdGhpcy5ib3R0b21fY2FyZCA9IFtdXHJcbiAgICAgICAgLy/lupXniYznmoRqc29u5a+56LGh5pWw5o2uXHJcbiAgICAgICAgdGhpcy5ib3R0b21fY2FyZF9kYXRhPVtdXHJcbiAgICAgICAgdGhpcy5jaG9vc2VfY2FyZF9kYXRhPVtdXHJcbiAgICAgICAgdGhpcy5vdXRjYXJfem9uZSA9IFtdXHJcblxyXG4gICAgICAgIHRoaXMucHVzaF9jYXJkX3RtcCA9IFtdXHJcbiAgICAgICAgLy/nm5HlkKzmnI3liqHlmag65LiL5Y+R54mM5raI5oGvXHJcbiAgICAgICAgbXlnbG9iYWwuc29ja2V0Lm9uUHVzaENhcmRzKGZ1bmN0aW9uKGRhdGEpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9uUHVzaENhcmRzXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgIHRoaXMuY2FyZF9kYXRhID0gZGF0YVxyXG4gICAgICAgICAgICB0aGlzLmN1cl9pbmRleF9jYXJkID0gZGF0YS5sZW5ndGggLSAxXHJcbiAgICAgICAgICAgIHRoaXMucHVzaENhcmQoZGF0YSlcclxuICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgIC8v5b6q546v5pKt5pS+5Y+R54mM6Z+z5pWIXHJcbiAgICAgICAgICAgICAgIC8vIHRoaXMuZmFwYWlfYXVkaW9JRCA9IGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC9mYXBhaTEubXAzXCIpLHRydWUpXHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInN0YXJ0IGZhcGFpX2F1ZGlvSURcIit0aGlzLmZhcGFpX2F1ZGlvSUQpIFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAvL+W3pui+ueenu+WKqOWumuaXtuWZqFxyXG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLl9ydW5hY3RpdmVfcHVzaGNhcmQuYmluZCh0aGlzKSwwLjMpXHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5wYXJlbnQuZW1pdChcInB1c2hjYXJkX290aGVyX2V2ZW50XCIpXHJcbiAgICAgICAgICAgXHJcbiAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG5cclxuICAgICAgICAvL+ebkeWQrOacjeWKoeWZqDrpgJrnn6XmiqLlnLDkuLvmtojmga8s5pi+56S655u45bqU55qEVUlcclxuICAgICAgICBteWdsb2JhbC5zb2NrZXQub25DYW5Sb2JTdGF0ZShmdW5jdGlvbihkYXRhKXtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coXCJvbkNhblJvYlN0YXRlXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgIC8v6L+Z6YeM6ZyA6KaBMuS4quWPmOmHj+adoeS7tu+8muiHquW3seaYr+S4i+S4gOS4quaKouWcsOS4u++8jDLlj5HniYzliqjnlLvnu5PmnZ9cclxuICAgICAgICAgICAgdGhpcy5yb2JfcGxheWVyX2FjY291bnRpZCA9IGRhdGFcclxuICAgICAgICAgICAgaWYoZGF0YT09bXlnbG9iYWwucGxheWVyRGF0YS5hY2NvdW50SUQgJiYgdGhpcy5mYXBhaV9lbmQ9PXRydWUpe1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yb2JVSS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIFxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuICAgICAgICBcclxuICAgICAgICAvL+ebkeWQrOacjeWKoeWZqOWPr+S7peWHuueJjOa2iOaBr1xyXG4gICAgICAgIG15Z2xvYmFsLnNvY2tldC5vbkNhbkNodUNhcmQoZnVuY3Rpb24oZGF0YSl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwib25DYW5Sb2JTdGF0ZVwiK0pTT04uc3RyaW5naWZ5KGRhdGEpKVxyXG4gICAgICAgICAgICAvL+WIpOaWreaYr+S4jeaYr+iHquW3seiDveWHuueJjFxyXG4gICAgICAgICAgICBpZihkYXRhPT1teWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRCl7XHJcbiAgICAgICAgICAgICAgICAvL+WFiOa4heeQhuWHuueJjOWMuuWfn1xyXG4gICAgICAgICAgICAgICAgdGhpcy5jbGVhck91dFpvbmUobXlnbG9iYWwucGxheWVyRGF0YS5hY2NvdW50SUQpXHJcbiAgICAgICAgICAgICAgICAvL+WFiOaKiuiHquW3seWHuueJjOWIl+ihqOe9ruepulxyXG4gICAgICAgICAgICAgICAgLy90aGlzLmNob29zZV9jYXJkX2RhdGE9W11cclxuICAgICAgICAgICAgICAgIC8v5pi+56S65Y+v5Lul5Ye654mM55qEVUlcclxuICAgICAgICAgICAgICAgIHRoaXMucGxheWluZ1VJX25vZGUuYWN0aXZlID0gdHJ1ZVxyXG5cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgLy/nm5HlkKzmnI3liqHlmajvvJrlhbbku5bnjqnlrrblh7rniYzmtojmga9cclxuICAgICAgICBteWdsb2JhbC5zb2NrZXQub25PdGhlclBsYXllckNodUNhcmQoZnVuY3Rpb24oZGF0YSl7XHJcbiAgICAgICAgICAgIC8ve1wiYWNjb3VudGlkXCI6XCIyMzU3NTQwXCIsXCJjYXJkc1wiOlt7XCJjYXJkaWRcIjo0LFwiY2FyZF9kYXRhXCI6e1wiaW5kZXhcIjo0LFwidmFsdWVcIjoxLFwic2hhcGVcIjoxfX1dfVxyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9uT3RoZXJQbGF5ZXJDaHVDYXJkXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcblxyXG4gICAgICAgICAgICB2YXIgYWNjb3VudGlkID0gZGF0YS5hY2NvdW50aWRcclxuICAgICAgICAgICAgdmFyIGdhbWVTY2VuZV9zY3JpcHQgPSB0aGlzLm5vZGUucGFyZW50LmdldENvbXBvbmVudChcImdhbWVTY2VuZVwiKVxyXG4gICAgICAgICAgICAvL+iOt+WPluWHuueJjOWMuuWfn+iKgueCuVxyXG4gICAgICAgICAgICB2YXIgb3V0Q2FyZF9ub2RlID0gZ2FtZVNjZW5lX3NjcmlwdC5nZXRVc2VyT3V0Q2FyZFBvc0J5QWNjb3VudChhY2NvdW50aWQpXHJcbiAgICAgICAgICAgIGlmKG91dENhcmRfbm9kZT09bnVsbCl7XHJcbiAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgdmFyIG5vZGVfY2FyZHMgPSBbXVxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPGRhdGEuY2FyZHMubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgICAgICB2YXIgY2FyZCA9IGNjLmluc3RhbnRpYXRlKHRoaXMuY2FyZF9wcmVmYWIpXHJcbiAgICAgICAgICAgICAgICBjYXJkLmdldENvbXBvbmVudChcImNhcmRcIikuc2hvd0NhcmRzKGRhdGEuY2FyZHNbaV0uY2FyZF9kYXRhLG15Z2xvYmFsLnBsYXllckRhdGEuYWNjb3VudElEKVxyXG4gICAgICAgICAgICAgICAgbm9kZV9jYXJkcy5wdXNoKGNhcmQpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5hcHBlbmRPdGhlckNhcmRzVG9PdXRab25lKG91dENhcmRfbm9kZSxub2RlX2NhcmRzLDApXHJcblxyXG4gICAgICAgICAgICBcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIC8v5YaF6YOo5LqL5Lu2OuaYvuekuuW6leeJjOS6i+S7tixkYXRh5piv5LiJ5byg5bqV54mM5pWw5o2uXHJcbiAgICAgICAgdGhpcy5ub2RlLm9uKFwic2hvd19ib3R0b21fY2FyZF9ldmVudFwiLGZ1bmN0aW9uKGRhdGEpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS1zaG93X2JvdHRvbV9jYXJkX2V2ZW50XCIsK2RhdGEpXHJcbiAgICAgICAgICBcclxuICAgICAgICAgICAgdGhpcy5ib3R0b21fY2FyZF9kYXRhID0gZGF0YVxyXG4gICAgICAgICAgICBcclxuICAgICAgICAgICAgZm9yKHZhciBpPTA7aTxkYXRhLmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIGNhcmQgPSB0aGlzLmJvdHRvbV9jYXJkW2ldXHJcbiAgICAgICAgICAgICAgICB2YXIgc2hvd19kYXRhID0gZGF0YVtpXVxyXG4gICAgICAgICAgICAgICAgdmFyIGNhbGxfZGF0YSA9IHtcclxuICAgICAgICAgICAgICAgICAgICBcIm9ialwiOmNhcmQsXHJcbiAgICAgICAgICAgICAgICAgICAgXCJkYXRhXCI6c2hvd19kYXRhLFxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJib3R0b20gc2hvd19kYXRhOlwiK0pTT04uc3RyaW5naWZ5KHNob3dfZGF0YSkpXHJcbiAgICAgICAgICAgICAgICB2YXIgcnVuID0gIGNjLmNhbGxGdW5jKGZ1bmN0aW9uKHRhcmdldCxhY3RpdmVkYXRhKXtcclxuICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgIHZhciBzaG93X2NhcmQgPSBhY3RpdmVkYXRhLm9ialxyXG4gICAgICAgICAgICAgICAgICAgIHZhciBzaG93X2RhdGEgPSBhY3RpdmVkYXRhLmRhdGFcclxuICAgICAgICAgICAgICAgICAgICAvL2NvbnNvbGUubG9nKFwiY2MuY2FsbEZ1bmM6XCIrSlNPTi5zdHJpbmdpZnkoc2hvd19kYXRhKSlcclxuICAgICAgICAgICAgICAgICAgICBzaG93X2NhcmQuZ2V0Q29tcG9uZW50KFwiY2FyZFwiKS5zaG93Q2FyZHMoc2hvd19kYXRhKVxyXG4gICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICB9LHRoaXMsY2FsbF9kYXRhKVxyXG5cclxuICAgICAgICAgICAgICAgIGNhcmQucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGNjLnJvdGF0ZUJ5KDAsMCwxODApLGNjLnJvdGF0ZUJ5KDAuMiwwLC05MCksIHJ1bixcclxuICAgICAgICAgICAgICAgIGNjLnJvdGF0ZUJ5KDAuMiwwLC05MCksY2Muc2NhbGVCeSgxLCAxLjIpKSk7XHJcbiAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvc3RhcnQubXAzXCIpKSBcclxuICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC8vdGhpcy5ub2RlLnBhcmVudC5lbWl0KFwiY2hhbmdlX3Jvb21fc3RhdGVfZXZlbnRcIixSb29tU3RhdGUuUk9PTV9QTEFZSU5HKVxyXG4gICAgICAgICAgICAvL+WmguaenOiHquW3seWcsOS4u++8jOe7meWKoOS4iuS4ieW8oOW6leeJjFxyXG4gICAgICAgICAgICBpZihteWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRD09bXlnbG9iYWwucGxheWVyRGF0YS5tYXN0ZXJfYWNjb3VudGlkKXtcclxuICAgICAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMucHVzaFRocmVlQ2FyZC5iaW5kKHRoaXMpLDAuMilcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBcclxuICAgICAgICAgICAgICBcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIC8v5rOo5YaM55uR5ZCs5LiA5Liq6YCJ5oup54mM5raI5oGvIFxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcImNob29zZV9jYXJkX2V2ZW50XCIsZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcImNob29zZV9jYXJkX2V2ZW50OlwiK0pTT04uc3RyaW5naWZ5KGV2ZW50KSlcclxuICAgICAgICAgICAgdmFyIGRldGFpbCA9IGV2ZW50XHJcbiAgICAgICAgICAgIHRoaXMuY2hvb3NlX2NhcmRfZGF0YS5wdXNoKGRldGFpbClcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcInVuY2hvb3NlX2NhcmRfZXZlbnRcIixmdW5jdGlvbihldmVudCl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidW5jaG9vc2VfY2FyZF9ldmVudDpcIisgZXZlbnQpXHJcbiAgICAgICAgICAgIHZhciBkZXRhaWwgPSBldmVudFxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMuY2hvb3NlX2NhcmRfZGF0YS5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgIGlmKHRoaXMuY2hvb3NlX2NhcmRfZGF0YVtpXS5jYXJkaWQ9PWRldGFpbCl7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jaG9vc2VfY2FyZF9kYXRhLnNwbGljZShpLDEpXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBzdGFydCAoKSB7XHJcbiAgICAgXHJcbiAgICB9LFxyXG5cclxuICAgIC8v5aSE55CG5Y+R54mM55qE5pWI5p6cXHJcbiAgICBfcnVuYWN0aXZlX3B1c2hjYXJkKCl7XHJcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcIl9ydW5hY3RpdmVfcHVzaGNhcmQ6XCIrdGhpcy5jdXJfaW5kZXhfY2FyZClcclxuICAgICAgICBpZih0aGlzLmN1cl9pbmRleF9jYXJkIDwgMCl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwicHVzaGNhcmQgZW5kXCIpXHJcbiAgICAgICAgICAgIC8v5Y+R54mM5Yqo55S75a6M5oiQ77yM5pi+56S65oqi5Zyw5Li75oyJ6ZKuXHJcbiAgICAgICAgICAgIC8vdGhpcy5yb2JVSS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuZmFwYWlfZW5kID0gdHJ1ZVxyXG4gICAgICAgICAgICBpZih0aGlzLnJvYl9wbGF5ZXJfYWNjb3VudGlkPT1teWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRCl7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJvYlVJLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgIC8vY29uc29sZS5sb2coXCJzdGFydCBmYXBhaV9hdWRpb0lEXCIrdGhpcy5mYXBhaV9hdWRpb0lEKSBcclxuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3AodGhpcy5mYXBhaV9hdWRpb0lEKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgXHJcblxyXG4gICAgICAgICAgICAgIC8v6YCa55+lZ2FtZXNjZW5l6IqC54K577yM5YCS6K6h5pe2XHJcbiAgICAgICAgICAgIHZhciBzZW5kZXZlbnQgPSB0aGlzLnJvYl9wbGF5ZXJfYWNjb3VudGlkXHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5wYXJlbnQuZW1pdChcImNhbnJvYl9ldmVudFwiLHNlbmRldmVudClcclxuXHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy/ljp/mnInpgLvovpEgIFxyXG4gICAgICAgIC8vIHZhciBtb3ZlX25vZGUgPSB0aGlzLmNhcmRzX25vZHNbdGhpcy5jdXJfaW5kZXhfY2FyZF1cclxuICAgICAgICAvLyBtb3ZlX25vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIC8vIHZhciBuZXd4ID0gbW92ZV9ub2RlLnggKyAodGhpcy5jYXJkX3dpZHRoICogMC40KnRoaXMuY3VyX2luZGV4X2NhcmQpIC0gKHRoaXMuY2FyZF93aWR0aCAqIDAuNClcclxuICAgICAgICAvLyB2YXIgYWN0aW9uID0gY2MubW92ZVRvKDAuMSwgY2MudjIobmV3eCwgLTI1MCkpO1xyXG4gICAgICAgIC8vIG1vdmVfbm9kZS5ydW5BY3Rpb24oYWN0aW9uKVxyXG4gICAgICAgIC8vIHRoaXMuY3VyX2luZGV4X2NhcmQtLVxyXG4gICAgICAgIC8vIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMuX3J1bmFjdGl2ZV9wdXNoY2FyZC5iaW5kKHRoaXMpLDAuMylcclxuXHJcbiAgICAgICAgXHJcbiAgICAgICAgdmFyIG1vdmVfbm9kZSA9IHRoaXMuY2FyZHNfbm9kc1t0aGlzLmNhcmRzX25vZHMubGVuZ3RoLXRoaXMuY3VyX2luZGV4X2NhcmQtMV1cclxuICAgICAgICBtb3ZlX25vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIHRoaXMucHVzaF9jYXJkX3RtcC5wdXNoKG1vdmVfbm9kZSlcclxuICAgICAgICB0aGlzLmZhcGFpX2F1ZGlvSUQgPSBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvZmFwYWkxLm1wM1wiKSlcclxuICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMucHVzaF9jYXJkX3RtcC5sZW5ndGgtMTtpKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIG1vdmVfbm9kZSA9IHRoaXMucHVzaF9jYXJkX3RtcFtpXVxyXG4gICAgICAgICAgICAgICAgdmFyIG5ld3ggPSBtb3ZlX25vZGUueCAtICh0aGlzLmNhcmRfd2lkdGggKiAwLjQpXHJcbiAgICAgICAgICAgICAgICB2YXIgYWN0aW9uID0gY2MubW92ZVRvKDAuMSwgY2MudjIobmV3eCwgLTI1MCkpO1xyXG4gICAgICAgICAgICAgICAgbW92ZV9ub2RlLnJ1bkFjdGlvbihhY3Rpb24pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIFxyXG4gICAgICAgIHRoaXMuY3VyX2luZGV4X2NhcmQtLVxyXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMuX3J1bmFjdGl2ZV9wdXNoY2FyZC5iaW5kKHRoaXMpLDAuMylcclxuICAgIH0sXHJcbiBcclxuICAgIC8v5a+554mM5o6S5bqPXHJcbiAgICBzb3J0Q2FyZCgpe1xyXG4gICAgICAgIHRoaXMuY2FyZHNfbm9kcy5zb3J0KGZ1bmN0aW9uKHgseSl7XHJcbiAgICAgICAgICAgIHZhciBhID0geC5nZXRDb21wb25lbnQoXCJjYXJkXCIpLmNhcmRfZGF0YTtcclxuICAgICAgICAgICAgdmFyIGIgPSB5LmdldENvbXBvbmVudChcImNhcmRcIikuY2FyZF9kYXRhO1xyXG5cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ3ZhbHVlJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgndmFsdWUnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuICBiLnZhbHVlLWEudmFsdWU7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSAmJiAhYi5oYXNPd25Qcm9wZXJ0eSgna2luZycpKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gLTE7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKCFhLmhhc093blByb3BlcnR5KCdraW5nJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgna2luZycpKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gMTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoYS5oYXNPd25Qcm9wZXJ0eSgna2luZycpICYmIGIuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuICBiLmtpbmctYS5raW5nO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSlcclxuICAgICAgICAvL3ZhciB4ID0gdGhpcy5jYXJkc19ub2RzWzBdLng7XHJcbiAgICAgICAgLy/ov5nph4zkvb/nlKjlm7rlrprlnZDmoIfvvIzlm6DkuLrlj5Z0aGlzLmNhcmRzX25vZHNbMF0ueGvlj6/og73mjpLluo/kuLrlrozmiJDvvIzlr7zoh7R46ZSZ6K+vXHJcbiAgICAgICAgLy/miYDku6XlgZoxMDAw5q+r56eS55qE5bu25pe2XHJcbiAgICAgICAgdmFyIHRpbWVvdXQgPSAxMDAwXHJcbiAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICAvL3ZhciB4ID0gLTQxNy42IFxyXG4gICAgICAgICAgICB2YXIgeCA9IHRoaXMuY2FyZHNfbm9kc1swXS54O1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcInNvcnQgeDpcIisgeClcclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmNhcmRzX25vZHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgICAgIHZhciBjYXJkID0gdGhpcy5jYXJkc19ub2RzW2ldO1xyXG4gICAgICAgICAgICAgICAgY2FyZC56SW5kZXggPSBpOyAvL+iuvue9rueJjOeahOWPoOWKoOasoeW6jyx6aW5kZXjotorlpKfmmL7npLrlnKjkuIrpnaJcclxuICAgICAgICAgICAgICAgIGNhcmQueCA9IHggKyBjYXJkLndpZHRoICogMC40ICogaTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSwgdGltZW91dCk7XHJcbiAgICAgICAgXHJcbiAgICAgICBcclxuICAgIH0sXHJcblxyXG4gIFxyXG4gICAgcHVzaENhcmQoZGF0YSl7XHJcbiAgICBpZiAoZGF0YSkge1xyXG4gICAgICAgICAgICBkYXRhLnNvcnQoZnVuY3Rpb24gKGEsIGIpIHtcclxuICAgICAgICAgICAgICAgIGlmIChhLmhhc093blByb3BlcnR5KCd2YWx1ZScpICYmIGIuaGFzT3duUHJvcGVydHkoJ3ZhbHVlJykpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gYi52YWx1ZSAtIGEudmFsdWU7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoYS5oYXNPd25Qcm9wZXJ0eSgna2luZycpICYmICFiLmhhc093blByb3BlcnR5KCdraW5nJykpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gLTE7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoIWEuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSAmJiBiLmhhc093blByb3BlcnR5KCdraW5nJykpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gMTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGlmIChhLmhhc093blByb3BlcnR5KCdraW5nJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgna2luZycpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGIua2luZyAtIGEua2luZztcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAvL+WIm+W7umNhcmTpooTliLbkvZNcclxuICAgICAgdGhpcy5jYXJkc19ub2RzID0gW11cclxuICAgICAgZm9yKHZhciBpPTA7aTwxNztpKyspe1xyXG4gICAgICAgIFxyXG4gICAgICAgIHZhciBjYXJkID0gY2MuaW5zdGFudGlhdGUodGhpcy5jYXJkX3ByZWZhYilcclxuICAgICAgICBjYXJkLnNjYWxlPTAuOFxyXG4gICAgICAgIGNhcmQucGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudFxyXG4gICAgICAgIC8vY2FyZC54ID0gY2FyZC53aWR0aCAqIDAuNCAqICgxNyAtIDEpICogKC0wLjUpICsgY2FyZC53aWR0aCAqIDAuNCAqIDA7XHJcbiAgICAgICAgY2FyZC54ID0gY2FyZC53aWR0aCAqIDAuNCAqICgtMC41KSAqICgtMTYpICsgY2FyZC53aWR0aCAqIDAuNCAqIDA7XHJcbiAgICAgICAgLy/ov5nph4zlrp7njrDkuLrvvIzmr4/lj5HkuIDlvKDniYzvvIzmlL7lnKjlt7Lnu4/lj5HnmoTniYzmnIDlkI7vvIznhLblkI7mlbTkvZPnp7vliqhcclxuICAgICAgICBjYXJkLnkgPSAtMjUwXHJcbiAgICAgICAgY2FyZC5hY3RpdmUgPSBmYWxzZVxyXG5cclxuICAgICAgICBjYXJkLmdldENvbXBvbmVudChcImNhcmRcIikuc2hvd0NhcmRzKGRhdGFbaV0sbXlnbG9iYWwucGxheWVyRGF0YS5hY2NvdW50SUQpXHJcbiAgICAgICAgLy/lrZjlgqjniYznmoTkv6Hmga8s55So5LqO5ZCO6Z2i5Y+R54mM5pWI5p6cXHJcbiAgICAgICAgdGhpcy5jYXJkc19ub2RzLnB1c2goY2FyZClcclxuICAgICAgICB0aGlzLmNhcmRfd2lkdGggPSBjYXJkLndpZHRoXHJcbiAgICAgIH1cclxuICAgICAgXHJcbiAgICAgIC8v5Yib5bu6M+W8oOW6leeJjFxyXG4gICAgICB0aGlzLmJvdHRvbV9jYXJkID0gW11cclxuICAgICAgZm9yKHZhciBpPTA7aTwzO2krKyl7XHJcbiAgICAgICAgdmFyIGRpX2NhcmQgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmNhcmRfcHJlZmFiKVxyXG4gICAgICAgIGRpX2NhcmQuc2NhbGU9MC40XHJcbiAgICAgICAgZGlfY2FyZC5wb3NpdGlvbiA9IHRoaXMuYm90dG9tX2NhcmRfcG9zX25vZGUucG9zaXRpb24gXHJcbiAgICAgICAgLy/kuInlvKDniYzvvIzkuK3pl7TlnZDmoIflsLHmmK9ib3R0b21fY2FyZF9wb3Nfbm9kZeiKgueCueWdkOagh++8jFxyXG4gICAgICAgIC8vMCzlkowy5Lik5byg54mM5bem5Y+z56e75Yqod2luZHRoKjAuNFxyXG4gICAgICAgIGlmKGk9PTApe1xyXG4gICAgICAgICAgICBcclxuICAgICAgICAgICAgZGlfY2FyZC54ID0gZGlfY2FyZC54IC0gZGlfY2FyZC53aWR0aCowLjRcclxuICAgICAgICB9ZWxzZSBpZihpPT0yKXtcclxuICAgICAgICAgICAgZGlfY2FyZC54ID0gZGlfY2FyZC54ICsgZGlfY2FyZC53aWR0aCowLjRcclxuICAgICAgICB9XHJcbiAgICAgICAgXHJcblxyXG4gICAgICAgIC8vZGlfY2FyZC54ID0gZGlfY2FyZC53aWR0aC1pKmRpX2NhcmQud2lkdGgtMjBcclxuICAgICAgICAvL2RpX2NhcmQueT02MFxyXG4gICAgICAgIGRpX2NhcmQucGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudFxyXG4gICAgICAgIC8v5a2Y5YKo5Zyo5a655Zmo6YeMXHJcbiAgICAgICAgdGhpcy5ib3R0b21fY2FyZC5wdXNoKGRpX2NhcmQpXHJcbiAgICAgIH1cclxuXHJcbiAgICB9LFxyXG5cclxuICAgIC8v57uZ546p5a625Y+R6YCB5LiJ5byg5bqV54mM5ZCO77yM6L+HMXMs5oqK54mM6K6+572u5YiweT0tMjUw5L2N572u5pWI5p6cXHJcbiAgICBzY2hlZHVsZVB1c2hUaHJlZUNhcmQoKXtcclxuICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMuY2FyZHNfbm9kcy5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgdmFyIGNhcmQgPSB0aGlzLmNhcmRzX25vZHNbaV1cclxuICAgICAgICAgICAgaWYoY2FyZC55PT0tMjMwKXtcclxuICAgICAgICAgICAgICAgIGNhcmQueSA9IC0yNTBcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICAvL+e7meWcsOS4u+WPkeS4ieW8oOaOku+8jOW5tuaYvuekuuWcqOWOn+acieeJjOeahOWQjumdolxyXG4gICAgcHVzaFRocmVlQ2FyZCgpe1xyXG4gICAgICAgIC8v5q+P5byg54mM55qE5YW25a6e5L2N572uIFxyXG4gICAgICAgIHZhciBsYXN0X2NhcmRfeCA9ICB0aGlzLmNhcmRzX25vZHNbdGhpcy5jYXJkc19ub2RzLmxlbmd0aC0xXS54XHJcbiAgICAgICAgZm9yKHZhciBpPTA7aTx0aGlzLmJvdHRvbV9jYXJkX2RhdGEubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgIHZhciBjYXJkID0gY2MuaW5zdGFudGlhdGUodGhpcy5jYXJkX3ByZWZhYilcclxuICAgICAgICAgICAgY2FyZC5zY2FsZT0wLjhcclxuICAgICAgICAgICAgY2FyZC5wYXJlbnQgPSB0aGlzLm5vZGUucGFyZW50XHJcbiAgICAgICAgICBcclxuICAgICAgICAgICAgY2FyZC54ID0gbGFzdF9jYXJkX3ggKyAoKGkrMSkqdGhpcy5jYXJkX3dpZHRoICogMC40KVxyXG4gICAgICAgICAgICBjYXJkLnkgPSAtMjMwICAvL+WFiOaKiuW6leebmOaUvuWcqC0yMzDvvIzlnKjorr7nva7kuKrlrprml7blmajkuIvnp7vliLAtMjUw55qE5L2N572uXHJcbiAgICAgICAgICAgXHJcbiAgICAgICAgICAgIC8vY29uc29sZS5sb2coXCJwdXNoVGhyZWVDYXJkIHg6XCIrY2FyZC54KVxyXG4gICAgICAgICAgICBjYXJkLmdldENvbXBvbmVudChcImNhcmRcIikuc2hvd0NhcmRzKHRoaXMuYm90dG9tX2NhcmRfZGF0YVtpXSxteWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRClcclxuICAgICAgICAgICAgY2FyZC5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuY2FyZHNfbm9kcy5wdXNoKGNhcmQpXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnNvcnRDYXJkKClcclxuICAgICAgICAvL+iuvue9ruS4gOS4quWumuaXtuWZqO+8jOWcqDJz5ZCO77yM5L+u5pS5eeWdkOagh+S4ui0yNTBcclxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLnNjaGVkdWxlUHVzaFRocmVlQ2FyZC5iaW5kKHRoaXMpLDIpXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBkZXN0b3J5Q2FyZChhY2NvdW50aWQsY2hvb3NlX2NhcmQpe1xyXG4gICAgICAgIGlmKGNob29zZV9jYXJkLmxlbmd0aD09MCl7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLyrlh7rniYzpgLvovpFcclxuICAgICAgICAgIDEuIOWwhumAieS4reeahOeJjCDku47niLboioLngrnkuK3np7vpmaRcclxuICAgICAgICAgIDIuIOS7jnRoaXMuY2FyZHNfbm9kcyDmlbDnu4TkuK3vvIzliKDpmaQg6YCJ5Lit55qE54mMIFxyXG4gICAgICAgICAgMy4g5bCGIOKAnOmAieS4reeahOeJjOKAnSDmt7vliqDliLDlh7rniYzljLrln59cclxuICAgICAgICAgICAgICAzLjEg5riF56m65Ye654mM5Yy65Z+fXHJcbiAgICAgICAgICAgICAgMy4yIOa3u+WKoOWtkOiKgueCuVxyXG4gICAgICAgICAgICAgIDMuMyDorr7nva5zY2FsZVxyXG4gICAgICAgICAgICAgIDMuNCDorr7nva5wb3NpdGlvblxyXG4gICAgICAgICAgNC4gIOmHjeaWsOiuvue9ruaJi+S4reeahOeJjOeahOS9jee9riAgdGhpcy51cGRhdGVDYXJkcygpO1xyXG4gICAgICAgICovXHJcbiAgICAgICAgLy8xLzLmraXpqqTliKDpmaToh6rlt7HmiYvkuIrnmoRjYXJk6IqC54K5IFxyXG4gICAgICAgIHZhciBkZXN0cm95X2NhcmQgPSBbXVxyXG4gICAgICAgIGZvcih2YXIgaT0wO2k8Y2hvb3NlX2NhcmQubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgIGZvcih2YXIgaj0wO2o8dGhpcy5jYXJkc19ub2RzLmxlbmd0aDtqKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIGNhcmRfaWQgPSB0aGlzLmNhcmRzX25vZHNbal0uZ2V0Q29tcG9uZW50KFwiY2FyZFwiKS5jYXJkX2lkXHJcbiAgICAgICAgICAgICAgICBpZihjYXJkX2lkPT1jaG9vc2VfY2FyZFtpXS5jYXJkaWQpe1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZGVzdHJveSBjYXJkIGlkOlwiK2NhcmRfaWQpXHJcbiAgICAgICAgICAgICAgICAgICAgLy90aGlzLmNhcmRzX25vZHNbal0uZGVzdHJveSgpXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jYXJkc19ub2RzW2pdLnJlbW92ZUZyb21QYXJlbnQodHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgZGVzdHJveV9jYXJkLnB1c2godGhpcy5jYXJkc19ub2RzW2pdKVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY2FyZHNfbm9kcy5zcGxpY2UoaiwxKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmFwcGVuZENhcmRzVG9PdXRab25lKGFjY291bnRpZCxkZXN0cm95X2NhcmQpXHJcbiAgICAgICAgdGhpcy51cGRhdGVDYXJkcygpXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICAvL+a4hemZpOaYvuekuuWHuueJjOiKgueCueWFqOmDqOWtkOiKgueCuSjlsLHmmK/miorlh7rniYznmoTmuIXnqbopXHJcbiAgICBjbGVhck91dFpvbmUoYWNjb3VudGlkKXtcclxuICAgICAgICB2YXIgZ2FtZVNjZW5lX3NjcmlwdCA9IHRoaXMubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KFwiZ2FtZVNjZW5lXCIpXHJcbiAgICAgICAgdmFyIG91dENhcmRfbm9kZSA9IGdhbWVTY2VuZV9zY3JpcHQuZ2V0VXNlck91dENhcmRQb3NCeUFjY291bnQoYWNjb3VudGlkKVxyXG4gICAgICAgIHZhciBjaGlsZHJlbiA9IG91dENhcmRfbm9kZS5jaGlsZHJlbjtcclxuICAgICAgICBmb3IodmFyIGk9MDtpPGNoaWxkcmVuLmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICB2YXIgY2FyZCA9IGNoaWxkcmVuW2ldOyBcclxuICAgICAgICAgICAgY2FyZC5kZXN0cm95KClcclxuICAgICAgICB9XHJcbiAgICAgICAgb3V0Q2FyZF9ub2RlLnJlbW92ZUFsbENoaWxkcmVuKHRydWUpO1xyXG4gICAgfSxcclxuICAgIC8v5a+55Ye655qE54mM5YGa5o6S5bqPXHJcbiAgICBwdXNoQ2FyZFNvcnQoY2FyZHMpe1xyXG4gICAgICAgIGlmKGNhcmRzLmxlbmd0aD09MSl7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICBjYXJkcy5zb3J0KGZ1bmN0aW9uKHgseSl7XHJcbiAgICAgICAgICAgIHZhciBhID0geC5nZXRDb21wb25lbnQoXCJjYXJkXCIpLmNhcmRfZGF0YTtcclxuICAgICAgICAgICAgdmFyIGIgPSB5LmdldENvbXBvbmVudChcImNhcmRcIikuY2FyZF9kYXRhO1xyXG5cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ3ZhbHVlJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgndmFsdWUnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIGIudmFsdWUgLSBhLnZhbHVlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChhLmhhc093blByb3BlcnR5KCdraW5nJykgJiYgIWIuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIC0xO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmICghYS5oYXNPd25Qcm9wZXJ0eSgna2luZycpICYmIGIuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIDE7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSAmJiBiLmhhc093blByb3BlcnR5KCdraW5nJykpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBiLmtpbmcgLSBhLmtpbmc7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KVxyXG4gICAgfSxcclxuXHJcbiAgICBhcHBlbmRPdGhlckNhcmRzVG9PdXRab25lKG91dENhcmRfbm9kZSxjYXJkcyx5b2Zmc2V0KXtcclxuICAgICAgIG91dENhcmRfbm9kZS5yZW1vdmVBbGxDaGlsZHJlbih0cnVlKTtcclxuXHJcbiAgICAgICAvL2NvbnNvbGUubG9nKFwiYXBwZW5kT3RoZXJDYXJkc1RvT3V0Wm9uZSBsZW5ndGhcIitjYXJkcy5sZW5ndGgpXHJcbiAgICAgICAvL+a3u+WKoOaWsOeahOWtkOiKgueCuVxyXG4gICAgICAgZm9yKHZhciBpPTA7aTxjYXJkcy5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICB2YXIgY2FyZCA9IGNhcmRzW2ldOyBcclxuICAgICAgICAgICBvdXRDYXJkX25vZGUuYWRkQ2hpbGQoY2FyZCwxMDAraSkgLy/nrKzkuozkuKrlj4LmlbDmmK96b3JkZXIs5L+d6K+B54mM5LiN6IO96KKr6YGu5L2PXHJcbiAgICAgICB9XHJcblxyXG4gICAgICAgLy/lr7nlh7rniYzov5vooYzmjpLluo9cclxuICAgICAgIC8v6K6+572u5Ye654mM6IqC54K555qE5Z2Q5qCHXHJcbiAgICAgICB2YXIgelBvaW50ID0gY2FyZHMubGVuZ3RoIC8gMjtcclxuICAgICAgIC8vY29uc29sZS5sb2coXCJhcHBlbmRPdGhlckNhcmRzVG9PdXRab25lIHplcm9Qb2ludDpcIit6UG9pbnQpXHJcbiAgICAgICBmb3IodmFyIGk9MDtpPGNhcmRzLmxlbmd0aDtpKyspe1xyXG4gICAgICAgIHZhciBjYXJkTm9kZSA9IG91dENhcmRfbm9kZS5nZXRDaGlsZHJlbigpW2ldXHJcbiAgICAgICAgdmFyIHggPSAoaSAtIHpQb2ludCkgKiAzMDtcclxuICAgICAgICB2YXIgeSA9IGNhcmROb2RlLnkreW9mZnNldDsgLy/lm6DkuLrmr4/kuKroioLngrnpnIDopoHnmoRZ5LiN5LiA5qC377yM5YGa5Y+C5pWw5Lyg5YWlXHJcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcIi0tLS0tY2FyZE5vZGU6IHg6XCIreCtcIiB5OlwiK3kpXHJcbiAgICAgICAgY2FyZE5vZGUuc2V0U2NhbGUoMC41LCAwLjUpOyAgICAgICAgICAgICAgICAgICBcclxuICAgICAgICBjYXJkTm9kZS5zZXRQb3NpdGlvbih4LHkpOyAgICAgICAgICAgICAgICAgICAgIFxyXG5cclxuICAgICAgIH1cclxuICAgIH0sXHJcbiAgICAvL+WwhiDigJzpgInkuK3nmoTniYzigJ0g5re75Yqg5Yiw5Ye654mM5Yy65Z+fXHJcbiAgICAvL2Rlc3Ryb3lfY2FyZOaYr+eOqeWutuacrOasoeWHuueahOeJjFxyXG4gICAgYXBwZW5kQ2FyZHNUb091dFpvbmUoYWNjb3VudGlkLGRlc3Ryb3lfY2FyZCl7XHJcbiAgICAgICAgaWYoZGVzdHJveV9jYXJkLmxlbmd0aD09MCl7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICAvL+WFiOe7meacrOasoeWHuueahOeJjOWBmuS4gOS4quaOkuW6j1xyXG4gICAgICAgdGhpcy5wdXNoQ2FyZFNvcnQoZGVzdHJveV9jYXJkKVxyXG4gICAgICAgLy9jb25zb2xlLmxvZyhcImFwcGVuZENhcmRzVG9PdXRab25lXCIpXHJcbiAgICAgICB2YXIgZ2FtZVNjZW5lX3NjcmlwdCA9IHRoaXMubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KFwiZ2FtZVNjZW5lXCIpXHJcbiAgICAgICAvL+iOt+WPluWHuueJjOWMuuWfn+iKgueCuVxyXG4gICAgICAgdmFyIG91dENhcmRfbm9kZSA9IGdhbWVTY2VuZV9zY3JpcHQuZ2V0VXNlck91dENhcmRQb3NCeUFjY291bnQoYWNjb3VudGlkKVxyXG4gICAgICAgdGhpcy5hcHBlbmRPdGhlckNhcmRzVG9PdXRab25lKG91dENhcmRfbm9kZSxkZXN0cm95X2NhcmQsMzYwKVxyXG4gICAgICAgLy9zY29uc29sZS5sb2coXCJPdXRab25lOlwiK291dENhcmRfbm9kZS5uYW1lKVxyXG5cclxuICAgIH0sXHJcblxyXG4gICAgLy/ph43mlrDmjpLluo/miYvkuIrnmoTniYws5bm256e75YqoXHJcbiAgICB1cGRhdGVDYXJkcygpe1xyXG4gICAgXHJcbiAgICAgICAgdmFyIHplcm9Qb2ludCA9IHRoaXMuY2FyZHNfbm9kcy5sZW5ndGggLyAyO1xyXG4gICAgICAgIC8vdmFyIGxhc3RfY2FyZF94ID0gdGhpcy5jYXJkc19ub2RzW3RoaXMuY2FyZHNfbm9kcy5sZW5ndGgtMV0ueFxyXG4gICAgICAgIGZvcih2YXIgaT0wO2k8dGhpcy5jYXJkc19ub2RzLmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICB2YXIgY2FyZE5vZGUgPSB0aGlzLmNhcmRzX25vZHNbaV1cclxuICAgICAgICAgICAgdmFyIHggPSAoaSAtIHplcm9Qb2ludCkqKHRoaXMuY2FyZF93aWR0aCAqIDAuNCk7XHJcbiAgICAgICAgICAgIGNhcmROb2RlLnNldFBvc2l0aW9uKHgsIC0yNTApOyAgXHJcbiAgICAgICAgfVxyXG5cclxuICAgIH0sXHJcbiAgICBcclxuICAgIHBsYXlQdXNoQ2FyZFNvdW5kKGNhcmRfbmFtZSl7XHJcbiAgICAgICAgY29uc29sZS5sb2coXCJwbGF5UHVzaENhcmRTb3VuZDpcIitjYXJkX25hbWUpXHJcbiAgICAgICAgXHJcbiAgICAgICAgaWYoY2FyZF9uYW1lPT1cIlwiKXtcclxuICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBzd2l0Y2goY2FyZF9uYW1lKXtcclxuICAgICAgICAgICAgY2FzZSBDYXJkc1ZhbHVlLm9uZS5uYW1lOlxyXG4gICAgICAgICAgICAgICAgYnJlYWtcclxuICAgICAgICAgICAgY2FzZSBDYXJkc1ZhbHVlLmRvdWJsZS5uYW1lOlxyXG4gICAgICAgICAgICAgICAgICAgIGlmKGlzb3Blbl9zb3VuZCl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC9kdWl6aS5tcDNcIikpIFxyXG4gICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBicmVhayAgXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9LFxyXG4gICAgb25CdXR0b25DbGljayhldmVudCxjdXN0b21EYXRhKXtcclxuICAgICAgICBzd2l0Y2goY3VzdG9tRGF0YSl7XHJcbiAgICAgICAgICAgIGNhc2UgXCJidG5fcWlhbmR6XCI6XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImJ0bl9xaWFuZHpcIilcclxuICAgICAgICAgICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0Um9iU3RhdGUocWlhbl9zdGF0ZS5xaWFuKVxyXG4gICAgICAgICAgICAgICAgdGhpcy5yb2JVSS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvd29tYW5famlhb19kaV96aHUub2dnXCIpKSBcclxuICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBjYXNlIFwiYnRuX2J1cWlhbmR6XCI6XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImJ0bl9idXFpYW5kelwiKVxyXG4gICAgICAgICAgICAgICAgbXlnbG9iYWwuc29ja2V0LnJlcXVlc3RSb2JTdGF0ZShxaWFuX3N0YXRlLmJ1cWlhbmcpXHJcbiAgICAgICAgICAgICAgICB0aGlzLnJvYlVJLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICBpZihpc29wZW5fc291bmQpe1xyXG4gICAgICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC93b21hbl9idV9qaWFvLm9nZ1wiKSkgXHJcbiAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgIGJyZWFrICAgIFxyXG4gICAgICAgICAgICAgY2FzZSBcIm5vcHVzaGNhcmRcIjogIC8v5LiN5Ye654mMXHJcbiAgICAgICAgICAgICAgICAgbXlnbG9iYWwuc29ja2V0LnJlcXVlc3RfYnVjaHVfY2FyZChbXSxudWxsKVxyXG4gICAgICAgICAgICAgICAgIHRoaXMucGxheWluZ1VJX25vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICAgY2FzZSBcInB1c2hjYXJkXCI6ICAgLy/lh7rniYxcclxuICAgICAgICAgICAgICAgICAvL+WFiOiOt+WPluacrOasoeWHuueJjOaVsOaNrlxyXG4gICAgICAgICAgICAgICAgIGlmKHRoaXMuY2hvb3NlX2NhcmRfZGF0YS5sZW5ndGg9PTApe1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMudGlwc0xhYmVsLnN0cmluZz1cIuivt+mAieaLqeeJjCFcIlxyXG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50aXBzTGFiZWwuc3RyaW5nPVwiXCJcclxuICAgICAgICAgICAgICAgICAgICB9LmJpbmQodGhpcyksIDIwMDApO1xyXG4gICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICBteWdsb2JhbC5zb2NrZXQucmVxdWVzdF9jaHVfY2FyZCh0aGlzLmNob29zZV9jYXJkX2RhdGEsZnVuY3Rpb24oZXJyLGRhdGEpe1xyXG4gICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgaWYoZXJyKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJyZXF1ZXN0X2NodV9jYXJkOlwiK2VycilcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJyZXF1ZXN0X2NodV9jYXJkXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHRoaXMudGlwc0xhYmVsLnN0cmluZz09XCJcIil7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRpcHNMYWJlbC5zdHJpbmcgPSBkYXRhLm1zZ1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudGlwc0xhYmVsLnN0cmluZz1cIlwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LmJpbmQodGhpcyksIDIwMDApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvL+WHuueJjOWksei0pe+8jOaKiumAieaLqeeahOeJjOW9kuS9jVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMuY2FyZHNfbm9kcy5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYXJkID0gdGhpcy5jYXJkc19ub2RzW2ldXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXJkLmVtaXQoXCJyZXNldF9jYXJkX2ZsYWdcIilcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmNob29zZV9jYXJkX2RhdGEgPSBbXVxyXG4gICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgIC8v5Ye654mM5oiQ5YqfXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInJlc3BfY2h1X2NhcmQgZGF0YTpcIitKU09OLnN0cmluZ2lmeShkYXRhKSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGxheWluZ1VJX25vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgICAgICAgICAgICAgIC8v5pKt5pS+5Ye654mM55qE5aOw6Z+zXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAvL3Jlc3BfY2h1X2NhcmQgZGF0YTp7XCJhY2NvdW50XCI6XCIyNTE5OTAxXCIsXCJtc2dcIjpcInN1Y2Vzc1wiLFwiY2FyZHZhbHVlXCI6e1wibmFtZVwiOlwiRG91YmxlXCIsXCJ2YWx1ZVwiOjF9fVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgLy97XCJ0eXBlXCI6XCJvdGhlcl9jaHVjYXJkX25vdGlmeVwiLFwicmVzdWx0XCI6MCxcImRhdGFcIjp7XCJhY2NvdW50aWRcIjpcIjI1MTk5MDFcIixcImNhcmRzXCI6W3tcImNhcmRpZFwiOjI0LFwiY2FyZF9kYXRhXCI6e1wiaW5kZXhcIjoyNCxcInZhbHVlXCI6NixcInNoYXBlXCI6MX19LHtcImNhcmRpZFwiOjI2LFwiY2FyZF9kYXRhXCI6e1wiaW5kZXhcIjoyNixcInZhbHVlXCI6NixcInNoYXBlXCI6M319XX0sXCJjYWxsQmFja0luZGV4XCI6MH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGxheVB1c2hDYXJkU291bmQoZGF0YS5jYXJkdmFsdWUubmFtZSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZGVzdG9yeUNhcmQoZGF0YS5hY2NvdW50LHRoaXMuY2hvb3NlX2NhcmRfZGF0YSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY2hvb3NlX2NhcmRfZGF0YSA9IFtdXHJcbiAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG4gICAgICAgICAgICAgICAgIC8vdGhpcy5wbGF5aW5nVUlfbm9kZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgICBjYXNlIFwidGlwY2FyZFwiOlxyXG4gICAgICAgICAgICAgICAgIGJyZWFrICAgICAgICAgICAgXHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcblxyXG59KTtcclxuIl19