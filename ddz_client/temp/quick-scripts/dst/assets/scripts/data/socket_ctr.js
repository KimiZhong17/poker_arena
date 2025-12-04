
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/data/socket_ctr.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9ce03TvsElJsaLzLDlseCff', 'socket_ctr');
// scripts/data/socket_ctr.js

"use strict";

exports.__esModule = true;
exports["default"] = void 0;
var _event_lister = _interopRequireDefault(require("../util/event_lister.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
var socketCtr = function socketCtr() {
  var that = {};
  var respone_map = {};
  var call_index = 0;
  var _socket = null;
  var event = (0, _event_lister["default"])({});
  var _sendmsg = function _sendmsg(cmdtype, req, callindex) {
    _socket.emit("notify", {
      cmd: cmdtype,
      data: req,
      callindex: callindex
    });
  };
  var _request = function _request(cmdtype, req, callback) {
    console.log("send cmd:" + cmdtype + "  " + JSON.stringify(req));
    call_index++;
    respone_map[call_index] = callback;
    _sendmsg(cmdtype, req, call_index);
  };
  that.initSocket = function () {
    var opts = {
      'reconnection': false,
      'force new connection': true,
      'transports': ['websocket', 'polling']
    };
    _socket = window.io.connect(defines.serverUrl, opts);
    _socket.on("connection", function () {
      console.log("connect server success!!");
    });
    _socket.on("notify", function (res) {
      console.log("on notify cmd:" + JSON.stringify(res));
      if (respone_map.hasOwnProperty(res.callBackIndex)) {
        var callback = respone_map[res.callBackIndex];
        if (callback) {
          callback(res.result, res.data);
        }
      } else {
        //if(res.callBackIndex!=0){
        //console.log("not found call index",res.callBackIndex)

        //提交一个监听的事件给监听器
        //  on notify cmd:{"type":"player_joinroom_notify","result":0,"data":
        //  {"accountid":"2586422","nick_name":"tiny110","avatarUrl":
        //  "avatar_3","goldcount":1000,"seatindex":2},"callBackIndex":null}
        //没有找到回到函数，就给事件监听器提交一个事件
        var type = res.type;
        event.fire(type, res.data);
        // }
      }
    });
  };

  that.request_wxLogin = function (req, callback) {
    _request("wxlogin", req, callback);
  };
  that.request_creatroom = function (req, callback) {
    _request("createroom_req", req, callback);
  };
  that.request_jion = function (req, callback) {
    _request("joinroom_req", req, callback);
  };
  that.request_enter_room = function (req, callback) {
    _request("enterroom_req", req, callback);
  };

  //发送不出牌信息
  that.request_buchu_card = function (req, callback) {
    _request("chu_bu_card_req", req, callback);
  };
  /*玩家出牌
    需要判断: 
       出的牌是否符合规则
       和上个出牌玩家比较，是否满足条件
    */
  that.request_chu_card = function (req, callback) {
    _request("chu_card_req", req, callback);
  };
  //监听其他玩家进入房间消息
  that.onPlayerJoinRoom = function (callback) {
    event.on("player_joinroom_notify", callback);
  };
  that.onPlayerReady = function (callback) {
    event.on("player_ready_notify", callback);
  };
  that.onGameStart = function (callback) {
    if (callback) {
      event.on("gameStart_notify", callback);
    }
  };
  that.onChangeHouseManage = function (callback) {
    if (callback) {
      event.on("changehousemanage_notify", callback);
    }
  };
  //发送ready消息
  that.requestReady = function () {
    _sendmsg("player_ready_notify", {}, null);
  };
  that.requestStart = function (callback) {
    _request("player_start_notify", {}, callback);
  };

  //玩家通知服务器抢地主消息
  that.requestRobState = function (state) {
    _sendmsg("player_rob_notify", state, null);
  };
  //服务器下发牌通知
  that.onPushCards = function (callback) {
    if (callback) {
      event.on("pushcard_notify", callback);
    }
  };

  //监听服务器通知开始抢地主消息
  that.onCanRobState = function (callback) {
    if (callback) {
      event.on("canrob_notify", callback);
    }
  };

  //监听服务器:通知谁抢地主操作消息
  that.onRobState = function (callback) {
    if (callback) {
      event.on("canrob_state_notify", callback);
    }
  };

  //监听服务器:确定地主消息
  that.onChangeMaster = function (callback) {
    if (callback) {
      event.on("change_master_notify", callback);
    }
  };

  //监听服务器:显示底牌消息
  that.onShowBottomCard = function (callback) {
    if (callback) {
      event.on("change_showcard_notify", callback);
    }
  };

  //监听服务器:可以出牌消息
  that.onCanChuCard = function (callback) {
    if (callback) {
      event.on("can_chu_card_notify", callback);
    }
  };
  that.onRoomChangeState = function (callback) {
    if (callback) {
      event.on("room_state_notify", callback);
    }
  };
  that.onOtherPlayerChuCard = function (callback) {
    if (callback) {
      event.on("other_chucard_notify", callback);
    }
  };
  return that;
};
var _default = socketCtr;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZGF0YVxcc29ja2V0X2N0ci5qcyJdLCJuYW1lcyI6WyJfZXZlbnRfbGlzdGVyIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwic29ja2V0Q3RyIiwidGhhdCIsInJlc3BvbmVfbWFwIiwiY2FsbF9pbmRleCIsIl9zb2NrZXQiLCJldmVudCIsImV2ZW50bGlzdGVyIiwiX3NlbmRtc2ciLCJjbWR0eXBlIiwicmVxIiwiY2FsbGluZGV4IiwiZW1pdCIsImNtZCIsImRhdGEiLCJfcmVxdWVzdCIsImNhbGxiYWNrIiwiY29uc29sZSIsImxvZyIsIkpTT04iLCJzdHJpbmdpZnkiLCJpbml0U29ja2V0Iiwib3B0cyIsIndpbmRvdyIsImlvIiwiY29ubmVjdCIsImRlZmluZXMiLCJzZXJ2ZXJVcmwiLCJvbiIsInJlcyIsImhhc093blByb3BlcnR5IiwiY2FsbEJhY2tJbmRleCIsInJlc3VsdCIsInR5cGUiLCJmaXJlIiwicmVxdWVzdF93eExvZ2luIiwicmVxdWVzdF9jcmVhdHJvb20iLCJyZXF1ZXN0X2ppb24iLCJyZXF1ZXN0X2VudGVyX3Jvb20iLCJyZXF1ZXN0X2J1Y2h1X2NhcmQiLCJyZXF1ZXN0X2NodV9jYXJkIiwib25QbGF5ZXJKb2luUm9vbSIsIm9uUGxheWVyUmVhZHkiLCJvbkdhbWVTdGFydCIsIm9uQ2hhbmdlSG91c2VNYW5hZ2UiLCJyZXF1ZXN0UmVhZHkiLCJyZXF1ZXN0U3RhcnQiLCJyZXF1ZXN0Um9iU3RhdGUiLCJzdGF0ZSIsIm9uUHVzaENhcmRzIiwib25DYW5Sb2JTdGF0ZSIsIm9uUm9iU3RhdGUiLCJvbkNoYW5nZU1hc3RlciIsIm9uU2hvd0JvdHRvbUNhcmQiLCJvbkNhbkNodUNhcmQiLCJvblJvb21DaGFuZ2VTdGF0ZSIsIm9uT3RoZXJQbGF5ZXJDaHVDYXJkIiwiX2RlZmF1bHQiLCJleHBvcnRzIiwibW9kdWxlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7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OlsiaW1wb3J0IGV2ZW50bGlzdGVyIGZyb20gXCIuLi91dGlsL2V2ZW50X2xpc3Rlci5qc1wiXHJcblxyXG5jb25zdCBzb2NrZXRDdHIgPSBmdW5jdGlvbigpe1xyXG4gICAgdmFyIHRoYXQgPSB7fVxyXG4gICAgdmFyIHJlc3BvbmVfbWFwID0ge30gXHJcbiAgICB2YXIgY2FsbF9pbmRleCA9IDBcclxuXHJcbiAgICB2YXIgX3NvY2tldCA9IG51bGxcclxuICAgIHZhciBldmVudCA9IGV2ZW50bGlzdGVyKHt9KVxyXG4gICAgY29uc3QgX3NlbmRtc2cgPSBmdW5jdGlvbihjbWR0eXBlLHJlcSxjYWxsaW5kZXgpe1xyXG4gICAgICAgIF9zb2NrZXQuZW1pdChcIm5vdGlmeVwiLHtjbWQ6Y21kdHlwZSxkYXRhOnJlcSxjYWxsaW5kZXg6Y2FsbGluZGV4fSlcclxuICAgIH0gXHJcbiBcclxuICAgIGNvbnN0IF9yZXF1ZXN0ID0gZnVuY3Rpb24oY21kdHlwZSxyZXEsY2FsbGJhY2spe1xyXG4gICAgICAgIGNvbnNvbGUubG9nKFwic2VuZCBjbWQ6XCIrY21kdHlwZStcIiAgXCIrIEpTT04uc3RyaW5naWZ5KHJlcSkpXHJcbiAgICAgICAgY2FsbF9pbmRleCsrIFxyXG4gICAgICAgIHJlc3BvbmVfbWFwW2NhbGxfaW5kZXhdID0gY2FsbGJhY2tcclxuICAgICAgICBfc2VuZG1zZyhjbWR0eXBlLHJlcSxjYWxsX2luZGV4KVxyXG4gICAgfSBcclxuICBcclxuICAgICAgICBcclxuICAgIHRoYXQuaW5pdFNvY2tldCA9IGZ1bmN0aW9uKCl7XHJcbiAgICAgICAgdmFyIG9wdHMgPSB7XHJcbiAgICAgICAgICAgICdyZWNvbm5lY3Rpb24nOmZhbHNlLFxyXG4gICAgICAgICAgICAnZm9yY2UgbmV3IGNvbm5lY3Rpb24nOiB0cnVlLFxyXG4gICAgICAgICAgICAndHJhbnNwb3J0cyc6Wyd3ZWJzb2NrZXQnLCAncG9sbGluZyddXHJcbiAgICAgICAgfVxyXG4gICAgICAgIF9zb2NrZXQgPSB3aW5kb3cuaW8uY29ubmVjdChkZWZpbmVzLnNlcnZlclVybCxvcHRzKTtcclxuXHJcbiAgICAgICAgX3NvY2tldC5vbihcImNvbm5lY3Rpb25cIixmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcImNvbm5lY3Qgc2VydmVyIHN1Y2Nlc3MhIVwiKVxyXG4gICAgICAgICAgfSlcclxuXHJcbiAgICAgICBfc29ja2V0Lm9uKFwibm90aWZ5XCIsZnVuY3Rpb24ocmVzKXtcclxuICAgICAgICAgY29uc29sZS5sb2coXCJvbiBub3RpZnkgY21kOlwiICsgSlNPTi5zdHJpbmdpZnkocmVzKSlcclxuICAgICAgICAgaWYocmVzcG9uZV9tYXAuaGFzT3duUHJvcGVydHkocmVzLmNhbGxCYWNrSW5kZXgpKXtcclxuICAgICAgICAgICB2YXIgY2FsbGJhY2sgPSByZXNwb25lX21hcFtyZXMuY2FsbEJhY2tJbmRleF1cclxuICAgICAgICAgICBpZihjYWxsYmFjayl7XHJcbiAgICAgICAgICAgICAgIGNhbGxiYWNrKHJlcy5yZXN1bHQscmVzLmRhdGEpXHJcbiAgICAgICAgICAgfVxyXG4gICAgICAgICAgfWVsc2V7XHJcbiAgICAgICAgICAgLy9pZihyZXMuY2FsbEJhY2tJbmRleCE9MCl7XHJcbiAgICAgICAgICAgLy9jb25zb2xlLmxvZyhcIm5vdCBmb3VuZCBjYWxsIGluZGV4XCIscmVzLmNhbGxCYWNrSW5kZXgpXHJcbiAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgIC8v5o+Q5Lqk5LiA5Liq55uR5ZCs55qE5LqL5Lu257uZ55uR5ZCs5ZmoXHJcbiAgICAgICAgLy8gIG9uIG5vdGlmeSBjbWQ6e1widHlwZVwiOlwicGxheWVyX2pvaW5yb29tX25vdGlmeVwiLFwicmVzdWx0XCI6MCxcImRhdGFcIjpcclxuICAgICAgICAvLyAge1wiYWNjb3VudGlkXCI6XCIyNTg2NDIyXCIsXCJuaWNrX25hbWVcIjpcInRpbnkxMTBcIixcImF2YXRhclVybFwiOlxyXG4gICAgICAgIC8vICBcImF2YXRhcl8zXCIsXCJnb2xkY291bnRcIjoxMDAwLFwic2VhdGluZGV4XCI6Mn0sXCJjYWxsQmFja0luZGV4XCI6bnVsbH1cclxuICAgICAgICAgICAgICAvL+ayoeacieaJvuWIsOWbnuWIsOWHveaVsO+8jOWwsee7meS6i+S7tuebkeWQrOWZqOaPkOS6pOS4gOS4quS6i+S7tlxyXG4gICAgICAgICAgICAgIHZhciB0eXBlID0gcmVzLnR5cGVcclxuICAgICAgICAgICAgICBldmVudC5maXJlKHR5cGUscmVzLmRhdGEpXHJcbiAgICAgICAgICAvLyB9XHJcbiAgICAgICAgICAgXHJcbiAgICAgICAgIH1cclxuXHJcbiAgICAgICAgfSlcclxuXHJcbiAgICB9XHJcblxyXG4gICAgdGhhdC5yZXF1ZXN0X3d4TG9naW4gPSBmdW5jdGlvbihyZXEsY2FsbGJhY2spe1xyXG4gICAgICAgIF9yZXF1ZXN0KFwid3hsb2dpblwiLHJlcSxjYWxsYmFjaylcclxuICAgIH1cclxuICAgIFxyXG4gICAgdGhhdC5yZXF1ZXN0X2NyZWF0cm9vbSA9IGZ1bmN0aW9uKHJlcSxjYWxsYmFjayl7XHJcbiAgICAgICAgX3JlcXVlc3QoXCJjcmVhdGVyb29tX3JlcVwiLHJlcSxjYWxsYmFjaylcclxuICAgIH1cclxuXHJcbiAgICB0aGF0LnJlcXVlc3RfamlvbiA9IGZ1bmN0aW9uKHJlcSxjYWxsYmFjayl7XHJcbiAgICAgICAgX3JlcXVlc3QoXCJqb2lucm9vbV9yZXFcIixyZXEsY2FsbGJhY2spXHJcbiAgICB9XHJcblxyXG4gICAgdGhhdC5yZXF1ZXN0X2VudGVyX3Jvb20gPSBmdW5jdGlvbihyZXEsY2FsbGJhY2spe1xyXG4gICAgICAgIF9yZXF1ZXN0KFwiZW50ZXJyb29tX3JlcVwiLHJlcSxjYWxsYmFjaylcclxuICAgIH1cclxuXHJcbiAgICAvL+WPkemAgeS4jeWHuueJjOS/oeaBr1xyXG4gICAgdGhhdC5yZXF1ZXN0X2J1Y2h1X2NhcmQgPSAgZnVuY3Rpb24ocmVxLGNhbGxiYWNrKXtcclxuICAgICAgICBfcmVxdWVzdChcImNodV9idV9jYXJkX3JlcVwiLHJlcSxjYWxsYmFjaylcclxuICAgIH1cclxuICAgIC8q546p5a625Ye654mMXHJcbiAgICAgIOmcgOimgeWIpOaWrTogXHJcbiAgICAgICAgIOWHuueahOeJjOaYr+WQpuespuWQiOinhOWImVxyXG4gICAgICAgICDlkozkuIrkuKrlh7rniYznjqnlrrbmr5TovoPvvIzmmK/lkKbmu6HotrPmnaHku7ZcclxuXHJcbiAgICAqL1xyXG4gICAgdGhhdC5yZXF1ZXN0X2NodV9jYXJkID0gZnVuY3Rpb24ocmVxLGNhbGxiYWNrKXtcclxuICAgICAgICBfcmVxdWVzdChcImNodV9jYXJkX3JlcVwiLHJlcSxjYWxsYmFjaylcclxuICAgIH1cclxuICAgIC8v55uR5ZCs5YW25LuW546p5a626L+b5YWl5oi/6Ze05raI5oGvXHJcbiAgICB0aGF0Lm9uUGxheWVySm9pblJvb20gPSBmdW5jdGlvbihjYWxsYmFjayl7XHJcbiAgICAgICAgIGV2ZW50Lm9uKFwicGxheWVyX2pvaW5yb29tX25vdGlmeVwiLGNhbGxiYWNrKVxyXG4gICAgfVxyXG5cclxuICAgIHRoYXQub25QbGF5ZXJSZWFkeSA9IGZ1bmN0aW9uKGNhbGxiYWNrKXtcclxuICAgICAgICBldmVudC5vbihcInBsYXllcl9yZWFkeV9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgIH1cclxuXHJcbiAgICB0aGF0Lm9uR2FtZVN0YXJ0ID0gZnVuY3Rpb24oY2FsbGJhY2spe1xyXG4gICAgICAgIGlmKGNhbGxiYWNrKXtcclxuICAgICAgICAgICBldmVudC5vbihcImdhbWVTdGFydF9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgdGhhdC5vbkNoYW5nZUhvdXNlTWFuYWdlID0gZnVuY3Rpb24oY2FsbGJhY2spe1xyXG4gICAgICAgIGlmKGNhbGxiYWNrKXtcclxuICAgICAgICAgICAgZXZlbnQub24oXCJjaGFuZ2Vob3VzZW1hbmFnZV9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICAvL+WPkemAgXJlYWR55raI5oGvXHJcbiAgICB0aGF0LnJlcXVlc3RSZWFkeSA9IGZ1bmN0aW9uKCl7XHJcbiAgICAgICAgX3NlbmRtc2coXCJwbGF5ZXJfcmVhZHlfbm90aWZ5XCIse30sbnVsbClcclxuICAgIH1cclxuXHJcbiAgICB0aGF0LnJlcXVlc3RTdGFydCA9IGZ1bmN0aW9uKGNhbGxiYWNrKXtcclxuICAgICAgICBfcmVxdWVzdChcInBsYXllcl9zdGFydF9ub3RpZnlcIix7fSxjYWxsYmFjaylcclxuICAgIH1cclxuXHJcbiAgICAvL+eOqeWutumAmuefpeacjeWKoeWZqOaKouWcsOS4u+a2iOaBr1xyXG4gICAgdGhhdC5yZXF1ZXN0Um9iU3RhdGUgPSBmdW5jdGlvbihzdGF0ZSl7XHJcbiAgICAgICAgX3NlbmRtc2coXCJwbGF5ZXJfcm9iX25vdGlmeVwiLHN0YXRlLG51bGwpXHJcbiAgICB9XHJcbiAgICAvL+acjeWKoeWZqOS4i+WPkeeJjOmAmuefpVxyXG4gICAgdGhhdC5vblB1c2hDYXJkcyA9IGZ1bmN0aW9uKGNhbGxiYWNrKXtcclxuICAgICAgICBpZihjYWxsYmFjayl7XHJcbiAgICAgICAgICAgIGV2ZW50Lm9uKFwicHVzaGNhcmRfbm90aWZ5XCIsY2FsbGJhY2spXHJcbiAgICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvL+ebkeWQrOacjeWKoeWZqOmAmuefpeW8gOWni+aKouWcsOS4u+a2iOaBr1xyXG4gICAgdGhhdC5vbkNhblJvYlN0YXRlID0gZnVuY3Rpb24oY2FsbGJhY2spe1xyXG4gICAgICAgIGlmKGNhbGxiYWNrKXtcclxuICAgICAgICAgICAgZXZlbnQub24oXCJjYW5yb2Jfbm90aWZ5XCIsY2FsbGJhY2spXHJcbiAgICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvL+ebkeWQrOacjeWKoeWZqDrpgJrnn6XosIHmiqLlnLDkuLvmk43kvZzmtojmga9cclxuICAgIHRoYXQub25Sb2JTdGF0ZSA9IGZ1bmN0aW9uKGNhbGxiYWNrKXtcclxuICAgICAgICBpZihjYWxsYmFjayl7XHJcbiAgICAgICAgICAgIGV2ZW50Lm9uKFwiY2Fucm9iX3N0YXRlX25vdGlmeVwiLGNhbGxiYWNrKVxyXG4gICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy/nm5HlkKzmnI3liqHlmag656Gu5a6a5Zyw5Li75raI5oGvXHJcbiAgICB0aGF0Lm9uQ2hhbmdlTWFzdGVyID0gZnVuY3Rpb24oY2FsbGJhY2spe1xyXG4gICAgICAgIGlmKGNhbGxiYWNrKXtcclxuICAgICAgICAgICAgZXZlbnQub24oXCJjaGFuZ2VfbWFzdGVyX25vdGlmeVwiLGNhbGxiYWNrKVxyXG4gICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy/nm5HlkKzmnI3liqHlmag65pi+56S65bqV54mM5raI5oGvXHJcbiAgICB0aGF0Lm9uU2hvd0JvdHRvbUNhcmQgPSBmdW5jdGlvbihjYWxsYmFjayl7XHJcbiAgICAgICAgaWYoY2FsbGJhY2spe1xyXG4gICAgICAgICAgICBldmVudC5vbihcImNoYW5nZV9zaG93Y2FyZF9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8v55uR5ZCs5pyN5Yqh5ZmoOuWPr+S7peWHuueJjOa2iOaBr1xyXG4gICAgdGhhdC5vbkNhbkNodUNhcmQgPSBmdW5jdGlvbihjYWxsYmFjayl7XHJcbiAgICAgICAgaWYoY2FsbGJhY2spe1xyXG4gICAgICAgICAgICBldmVudC5vbihcImNhbl9jaHVfY2FyZF9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgdGhhdC5vblJvb21DaGFuZ2VTdGF0ZSA9IGZ1bmN0aW9uKGNhbGxiYWNrKXtcclxuICAgICAgICBpZihjYWxsYmFjayl7XHJcbiAgICAgICAgICAgIGV2ZW50Lm9uKFwicm9vbV9zdGF0ZV9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgdGhhdC5vbk90aGVyUGxheWVyQ2h1Q2FyZCA9IGZ1bmN0aW9uKGNhbGxiYWNrKXtcclxuICAgICAgICBpZihjYWxsYmFjayl7XHJcbiAgICAgICAgICAgIGV2ZW50Lm9uKFwib3RoZXJfY2h1Y2FyZF9ub3RpZnlcIixjYWxsYmFjaylcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICByZXR1cm4gdGhhdFxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBzb2NrZXRDdHIgIl19