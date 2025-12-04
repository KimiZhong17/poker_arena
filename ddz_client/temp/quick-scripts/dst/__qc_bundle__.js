
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/migration/use_v2.0.x_cc.Toggle_event');
require('./assets/scripts/data/player');
require('./assets/scripts/data/socket_ctr');
require('./assets/scripts/gameScene/gameScene');
require('./assets/scripts/gameScene/gamebeforeUI');
require('./assets/scripts/gameScene/gameingUI');
require('./assets/scripts/gameScene/prefabs/card');
require('./assets/scripts/gameScene/prefabs/player_node');
require('./assets/scripts/hallscene/hallScene');
require('./assets/scripts/hallscene/prefabs_script/creatRoom');
require('./assets/scripts/hallscene/prefabs_script/joinRoom');
require('./assets/scripts/loginscene/loginScene');
require('./assets/scripts/mygolbal');
require('./assets/scripts/util/event_lister');
require('./assets/scripts/util/waitnode');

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/util/waitnode.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '17318Pv1MxELb6d+o/SHo0s', 'waitnode');
// scripts/util/waitnode.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    loadimage_target: cc.Node,
    _isShow: false,
    lblContent: cc.Label
  },
  // LIFE-CYCLE CALLBACKS:
  // onLoad () {},
  start: function start() {
    this.node.active = this._isShow;
  },
  update: function update(dt) {
    this.loadimage_target.rotation = this.loadimage_target.rotation - dt * 45;
  },
  //content为label显示的内容
  show: function show(content) {
    this._isShow = true;
    if (this.node) {
      this.node.active = this._isShow;
    }
    if (this.lblContent) {
      if (content == null) {
        content = "";
      }
      this.lblContent.string = content;
    }
  },
  hide: function hide() {
    this._isShow = false;
    if (this.node) {
      this.node.active = this._isShow;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdXRpbFxcd2FpdG5vZGUuanMiXSwibmFtZXMiOlsiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJsb2FkaW1hZ2VfdGFyZ2V0IiwiTm9kZSIsIl9pc1Nob3ciLCJsYmxDb250ZW50IiwiTGFiZWwiLCJzdGFydCIsIm5vZGUiLCJhY3RpdmUiLCJ1cGRhdGUiLCJkdCIsInJvdGF0aW9uIiwic2hvdyIsImNvbnRlbnQiLCJzdHJpbmciLCJoaWRlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUNBQSxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUVyQkMsVUFBVSxFQUFFO0lBQ1JDLGdCQUFnQixFQUFDSixFQUFFLENBQUNLLElBQUk7SUFDeEJDLE9BQU8sRUFBQyxLQUFLO0lBQ2JDLFVBQVUsRUFBQ1AsRUFBRSxDQUFDUTtFQUNsQixDQUFDO0VBRUQ7RUFFQTtFQUVBQyxLQUFLLFdBQUFBLE1BQUEsRUFBSTtJQUNMLElBQUksQ0FBQ0MsSUFBSSxDQUFDQyxNQUFNLEdBQUcsSUFBSSxDQUFDTCxPQUFPO0VBQ25DLENBQUM7RUFFRE0sTUFBTSxXQUFBQSxPQUFFQyxFQUFFLEVBQUU7SUFDUixJQUFJLENBQUNULGdCQUFnQixDQUFDVSxRQUFRLEdBQUcsSUFBSSxDQUFDVixnQkFBZ0IsQ0FBQ1UsUUFBUSxHQUFHRCxFQUFFLEdBQUMsRUFBRTtFQUMzRSxDQUFDO0VBRUQ7RUFDQUUsSUFBSSxXQUFBQSxLQUFDQyxPQUFPLEVBQUM7SUFDVCxJQUFJLENBQUNWLE9BQU8sR0FBRyxJQUFJO0lBQ25CLElBQUcsSUFBSSxDQUFDSSxJQUFJLEVBQUM7TUFDVCxJQUFJLENBQUNBLElBQUksQ0FBQ0MsTUFBTSxHQUFHLElBQUksQ0FBQ0wsT0FBTztJQUNuQztJQUNBLElBQUcsSUFBSSxDQUFDQyxVQUFVLEVBQUM7TUFDZixJQUFHUyxPQUFPLElBQUksSUFBSSxFQUFDO1FBQ2ZBLE9BQU8sR0FBRyxFQUFFO01BQ2hCO01BQ0EsSUFBSSxDQUFDVCxVQUFVLENBQUNVLE1BQU0sR0FBR0QsT0FBTztJQUNwQztFQUNKLENBQUM7RUFFREUsSUFBSSxXQUFBQSxLQUFBLEVBQUU7SUFDRixJQUFJLENBQUNaLE9BQU8sR0FBRyxLQUFLO0lBQ3BCLElBQUcsSUFBSSxDQUFDSSxJQUFJLEVBQUM7TUFDVCxJQUFJLENBQUNBLElBQUksQ0FBQ0MsTUFBTSxHQUFHLElBQUksQ0FBQ0wsT0FBTztJQUNuQztFQUNKO0FBRUosQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJcclxuY2MuQ2xhc3Moe1xyXG4gICAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG5cclxuICAgIHByb3BlcnRpZXM6IHtcclxuICAgICAgICBsb2FkaW1hZ2VfdGFyZ2V0OmNjLk5vZGUsXHJcbiAgICAgICAgX2lzU2hvdzpmYWxzZSxcclxuICAgICAgICBsYmxDb250ZW50OmNjLkxhYmVsLFxyXG4gICAgfSxcclxuXHJcbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcclxuXHJcbiAgICAvLyBvbkxvYWQgKCkge30sXHJcblxyXG4gICAgc3RhcnQgKCkge1xyXG4gICAgICAgIHRoaXMubm9kZS5hY3RpdmUgPSB0aGlzLl9pc1Nob3c7XHJcbiAgICB9LFxyXG5cclxuICAgIHVwZGF0ZSAoZHQpIHtcclxuICAgICAgICB0aGlzLmxvYWRpbWFnZV90YXJnZXQucm90YXRpb24gPSB0aGlzLmxvYWRpbWFnZV90YXJnZXQucm90YXRpb24gLSBkdCo0NTtcclxuICAgIH0sXHJcblxyXG4gICAgLy9jb250ZW505Li6bGFiZWzmmL7npLrnmoTlhoXlrrlcclxuICAgIHNob3coY29udGVudCl7XHJcbiAgICAgICAgdGhpcy5faXNTaG93ID0gdHJ1ZTtcclxuICAgICAgICBpZih0aGlzLm5vZGUpe1xyXG4gICAgICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gdGhpcy5faXNTaG93OyAgIFxyXG4gICAgICAgIH1cclxuICAgICAgICBpZih0aGlzLmxibENvbnRlbnQpe1xyXG4gICAgICAgICAgICBpZihjb250ZW50ID09IG51bGwpe1xyXG4gICAgICAgICAgICAgICAgY29udGVudCA9IFwiXCI7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5sYmxDb250ZW50LnN0cmluZyA9IGNvbnRlbnQ7XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbiAgICBoaWRlKCl7XHJcbiAgICAgICAgdGhpcy5faXNTaG93ID0gZmFsc2U7XHJcbiAgICAgICAgaWYodGhpcy5ub2RlKXtcclxuICAgICAgICAgICAgdGhpcy5ub2RlLmFjdGl2ZSA9IHRoaXMuX2lzU2hvdzsgICBcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG59KTtcclxuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/migration/use_v2.0.x_cc.Toggle_event.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'cbde4qWi4FANY7uFPY+5IqB', 'use_v2.0.x_cc.Toggle_event');
// migration/use_v2.0.x_cc.Toggle_event.js

"use strict";

/*
 * This script is automatically generated by Cocos Creator and is only compatible with projects prior to v2.1.0.
 * You do not need to manually add this script in any other project.
 * If you don't use cc.Toggle in your project, you can delete this script directly.
 * If your project is hosted in VCS such as git, submit this script together.
 *
 * 此脚本由 Cocos Creator 自动生成，仅用于兼容 v2.1.0 之前版本的工程，
 * 你无需在任何其它项目中手动添加此脚本。
 * 如果你的项目中没用到 Toggle，可直接删除该脚本。
 * 如果你的项目有托管于 git 等版本库，请将此脚本一并上传。
 */

if (cc.Toggle) {
  // Whether the 'toggle' and 'checkEvents' events are fired when 'toggle.check() / toggle.uncheck()' is called in the code
  // 在代码中调用 'toggle.check() / toggle.uncheck()' 时是否触发 'toggle' 与 'checkEvents' 事件
  cc.Toggle._triggerEventInScript_check = true;
}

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcbWlncmF0aW9uXFx1c2VfdjIuMC54X2NjLlRvZ2dsZV9ldmVudC5qcyJdLCJuYW1lcyI6WyJjYyIsIlRvZ2dsZSIsIl90cmlnZ2VyRXZlbnRJblNjcmlwdF9jaGVjayJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLElBQUlBLEVBQUUsQ0FBQ0MsTUFBTSxFQUFFO0VBQ1g7RUFDQTtFQUNBRCxFQUFFLENBQUNDLE1BQU0sQ0FBQ0MsMkJBQTJCLEdBQUcsSUFBSTtBQUNoRCIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFRoaXMgc2NyaXB0IGlzIGF1dG9tYXRpY2FsbHkgZ2VuZXJhdGVkIGJ5IENvY29zIENyZWF0b3IgYW5kIGlzIG9ubHkgY29tcGF0aWJsZSB3aXRoIHByb2plY3RzIHByaW9yIHRvIHYyLjEuMC5cbiAqIFlvdSBkbyBub3QgbmVlZCB0byBtYW51YWxseSBhZGQgdGhpcyBzY3JpcHQgaW4gYW55IG90aGVyIHByb2plY3QuXG4gKiBJZiB5b3UgZG9uJ3QgdXNlIGNjLlRvZ2dsZSBpbiB5b3VyIHByb2plY3QsIHlvdSBjYW4gZGVsZXRlIHRoaXMgc2NyaXB0IGRpcmVjdGx5LlxuICogSWYgeW91ciBwcm9qZWN0IGlzIGhvc3RlZCBpbiBWQ1Mgc3VjaCBhcyBnaXQsIHN1Ym1pdCB0aGlzIHNjcmlwdCB0b2dldGhlci5cbiAqXG4gKiDmraTohJrmnKznlLEgQ29jb3MgQ3JlYXRvciDoh6rliqjnlJ/miJDvvIzku4XnlKjkuo7lhbzlrrkgdjIuMS4wIOS5i+WJjeeJiOacrOeahOW3peeoi++8jFxuICog5L2g5peg6ZyA5Zyo5Lu75L2V5YW25a6D6aG555uu5Lit5omL5Yqo5re75Yqg5q2k6ISa5pys44CCXG4gKiDlpoLmnpzkvaDnmoTpobnnm67kuK3msqHnlKjliLAgVG9nZ2xl77yM5Y+v55u05o6l5Yig6Zmk6K+l6ISa5pys44CCXG4gKiDlpoLmnpzkvaDnmoTpobnnm67mnInmiZjnrqHkuo4gZ2l0IOetieeJiOacrOW6k++8jOivt+WwhuatpOiEmuacrOS4gOW5tuS4iuS8oOOAglxuICovXG5cbmlmIChjYy5Ub2dnbGUpIHtcbiAgICAvLyBXaGV0aGVyIHRoZSAndG9nZ2xlJyBhbmQgJ2NoZWNrRXZlbnRzJyBldmVudHMgYXJlIGZpcmVkIHdoZW4gJ3RvZ2dsZS5jaGVjaygpIC8gdG9nZ2xlLnVuY2hlY2soKScgaXMgY2FsbGVkIGluIHRoZSBjb2RlXG4gICAgLy8g5Zyo5Luj56CB5Lit6LCD55SoICd0b2dnbGUuY2hlY2soKSAvIHRvZ2dsZS51bmNoZWNrKCknIOaXtuaYr+WQpuinpuWPkSAndG9nZ2xlJyDkuI4gJ2NoZWNrRXZlbnRzJyDkuovku7ZcbiAgICBjYy5Ub2dnbGUuX3RyaWdnZXJFdmVudEluU2NyaXB0X2NoZWNrID0gdHJ1ZTtcbn1cbiJdfQ==
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/util/event_lister.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd485eyCsiBLBqweDM7SjVQh', 'event_lister');
// scripts/util/event_lister.js

"use strict";

exports.__esModule = true;
exports["default"] = void 0;
var eventLister = function eventLister(obj) {
  var register = {};
  obj.on = function (type, method) {
    if (register.hasOwnProperty(type)) {
      register[type].push(method);
    } else {
      register[type] = [method];
    }
  };
  obj.fire = function (type) {
    if (register.hasOwnProperty(type)) {
      var methodList = register[type];
      for (var i = 0; i < methodList.length; ++i) {
        var handle = methodList[i];
        var args = [];
        for (var i = 1; i < arguments.length; ++i) {
          args.push(arguments[i]);
        }

        //handle.call(this,args)
        console.log("handle.call(this,args) type:" + type);
        handle.apply(this, args);
      }
    }
  };
  obj.removeLister = function (type) {
    register[type] = [];
  };
  obj.removeAllLister = function () {
    register = {};
  };
  return obj;
};
var _default = eventLister;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdXRpbFxcZXZlbnRfbGlzdGVyLmpzIl0sIm5hbWVzIjpbImV2ZW50TGlzdGVyIiwib2JqIiwicmVnaXN0ZXIiLCJvbiIsInR5cGUiLCJtZXRob2QiLCJoYXNPd25Qcm9wZXJ0eSIsInB1c2giLCJmaXJlIiwibWV0aG9kTGlzdCIsImkiLCJsZW5ndGgiLCJoYW5kbGUiLCJhcmdzIiwiYXJndW1lbnRzIiwiY29uc29sZSIsImxvZyIsImFwcGx5IiwicmVtb3ZlTGlzdGVyIiwicmVtb3ZlQWxsTGlzdGVyIiwiX2RlZmF1bHQiLCJleHBvcnRzIiwibW9kdWxlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBTUEsV0FBVyxHQUFHLFNBQWRBLFdBQVdBLENBQVlDLEdBQUcsRUFBQztFQUM3QixJQUFJQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO0VBRWpCRCxHQUFHLENBQUNFLEVBQUUsR0FBRyxVQUFTQyxJQUFJLEVBQUNDLE1BQU0sRUFBQztJQUMxQixJQUFHSCxRQUFRLENBQUNJLGNBQWMsQ0FBQ0YsSUFBSSxDQUFDLEVBQUM7TUFDN0JGLFFBQVEsQ0FBQ0UsSUFBSSxDQUFDLENBQUNHLElBQUksQ0FBQ0YsTUFBTSxDQUFDO0lBQy9CLENBQUMsTUFBSTtNQUNESCxRQUFRLENBQUNFLElBQUksQ0FBQyxHQUFHLENBQUNDLE1BQU0sQ0FBQztJQUM3QjtFQUNKLENBQUM7RUFFREosR0FBRyxDQUFDTyxJQUFJLEdBQUcsVUFBU0osSUFBSSxFQUFDO0lBQ3JCLElBQUdGLFFBQVEsQ0FBQ0ksY0FBYyxDQUFDRixJQUFJLENBQUMsRUFBRTtNQUM5QixJQUFJSyxVQUFVLEdBQUdQLFFBQVEsQ0FBQ0UsSUFBSSxDQUFDO01BQy9CLEtBQUksSUFBSU0sQ0FBQyxHQUFDLENBQUMsRUFBQ0EsQ0FBQyxHQUFDRCxVQUFVLENBQUNFLE1BQU0sRUFBQyxFQUFFRCxDQUFDLEVBQUM7UUFDaEMsSUFBSUUsTUFBTSxHQUFHSCxVQUFVLENBQUNDLENBQUMsQ0FBQztRQUMxQixJQUFJRyxJQUFJLEdBQUcsRUFBRTtRQUNiLEtBQUksSUFBSUgsQ0FBQyxHQUFHLENBQUMsRUFBQ0EsQ0FBQyxHQUFDSSxTQUFTLENBQUNILE1BQU0sRUFBQyxFQUFFRCxDQUFDLEVBQUM7VUFDakNHLElBQUksQ0FBQ04sSUFBSSxDQUFDTyxTQUFTLENBQUNKLENBQUMsQ0FBQyxDQUFDO1FBQzNCOztRQUVBO1FBQ0FLLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLDhCQUE4QixHQUFDWixJQUFJLENBQUM7UUFDaERRLE1BQU0sQ0FBQ0ssS0FBSyxDQUFDLElBQUksRUFBQ0osSUFBSSxDQUFDO01BQzNCO0lBQ0o7RUFDSixDQUFDO0VBRURaLEdBQUcsQ0FBQ2lCLFlBQVksR0FBRyxVQUFTZCxJQUFJLEVBQUM7SUFDN0JGLFFBQVEsQ0FBQ0UsSUFBSSxDQUFDLEdBQUcsRUFBRTtFQUN2QixDQUFDO0VBRURILEdBQUcsQ0FBQ2tCLGVBQWUsR0FBRyxZQUFVO0lBQzVCakIsUUFBUSxHQUFHLENBQUMsQ0FBQztFQUNqQixDQUFDO0VBRUQsT0FBT0QsR0FBRztBQUNkLENBQUM7QUFBQSxJQUFBbUIsUUFBQSxHQUVjcEIsV0FBVztBQUFBcUIsT0FBQSxjQUFBRCxRQUFBO0FBQUFFLE1BQUEsQ0FBQUQsT0FBQSxHQUFBQSxPQUFBIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBldmVudExpc3RlciA9IGZ1bmN0aW9uKG9iail7XHJcbiAgICB2YXIgcmVnaXN0ZXIgPSB7fVxyXG5cclxuICAgIG9iai5vbiA9IGZ1bmN0aW9uKHR5cGUsbWV0aG9kKXtcclxuICAgICAgICBpZihyZWdpc3Rlci5oYXNPd25Qcm9wZXJ0eSh0eXBlKSl7XHJcbiAgICAgICAgICAgIHJlZ2lzdGVyW3R5cGVdLnB1c2gobWV0aG9kKVxyXG4gICAgICAgIH1lbHNle1xyXG4gICAgICAgICAgICByZWdpc3Rlclt0eXBlXSA9IFttZXRob2RdXHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIG9iai5maXJlID0gZnVuY3Rpb24odHlwZSl7XHJcbiAgICAgICAgaWYocmVnaXN0ZXIuaGFzT3duUHJvcGVydHkodHlwZSkpIHtcclxuICAgICAgICAgICAgdmFyIG1ldGhvZExpc3QgPSByZWdpc3Rlclt0eXBlXVxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPG1ldGhvZExpc3QubGVuZ3RoOysraSl7XHJcbiAgICAgICAgICAgICAgICB2YXIgaGFuZGxlID0gbWV0aG9kTGlzdFtpXVxyXG4gICAgICAgICAgICAgICAgdmFyIGFyZ3MgPSBbXVxyXG4gICAgICAgICAgICAgICAgZm9yKHZhciBpID0gMTtpPGFyZ3VtZW50cy5sZW5ndGg7KytpKXtcclxuICAgICAgICAgICAgICAgICAgICBhcmdzLnB1c2goYXJndW1lbnRzW2ldKVxyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIC8vaGFuZGxlLmNhbGwodGhpcyxhcmdzKVxyXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJoYW5kbGUuY2FsbCh0aGlzLGFyZ3MpIHR5cGU6XCIrdHlwZSlcclxuICAgICAgICAgICAgICAgIGhhbmRsZS5hcHBseSh0aGlzLGFyZ3MpXHJcbiAgICAgICAgICAgIH0gXHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIG9iai5yZW1vdmVMaXN0ZXIgPSBmdW5jdGlvbih0eXBlKXtcclxuICAgICAgICByZWdpc3Rlclt0eXBlXSA9IFtdXHJcbiAgICB9XHJcblxyXG4gICAgb2JqLnJlbW92ZUFsbExpc3RlciA9IGZ1bmN0aW9uKCl7XHJcbiAgICAgICAgcmVnaXN0ZXIgPSB7fVxyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBvYmpcclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgZXZlbnRMaXN0ZXIiXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/gameScene/prefabs/player_node.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'aa64aMZgnFIfLx2Lmi+lbwV', 'player_node');
// scripts/gameScene/prefabs/player_node.js

"use strict";

var _mygolbal = _interopRequireDefault(require("../../mygolbal.js"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    account_label: cc.Label,
    nickname_label: cc.Label,
    room_touxiang: cc.Sprite,
    globalcount_label: cc.Label,
    headimage: cc.Sprite,
    readyimage: cc.Node,
    offlineimage: cc.Node,
    card_node: cc.Node,
    card_prefab: cc.Prefab,
    //tips_label:cc.Label,
    clockimage: cc.Node,
    qiangdidzhu_node: cc.Node,
    //抢地主的父节点
    time_label: cc.Label,
    robimage_sp: cc.SpriteFrame,
    robnoimage_sp: cc.SpriteFrame,
    robIconSp: cc.Sprite,
    robIcon_Sp: cc.Node,
    robnoIcon_Sp: cc.Node,
    masterIcon: cc.Node
  },
  // LIFE-CYCLE CALLBACKS:
  onLoad: function onLoad() {
    this.readyimage.active = false;
    this.offlineimage.active = false;

    //监听开始游戏事件(客户端发给客户端)
    this.node.on("gamestart_event", function (event) {
      this.readyimage.active = false;
    }.bind(this));

    //给其他玩家发牌事件
    this.node.on("push_card_event", function (event) {
      console.log("on push_card_event");
      //自己不再发牌
      if (this.accountid == _mygolbal["default"].playerData.accountID) {
        return;
      }
      this.pushCard();
    }.bind(this));
    this.node.on("playernode_rob_state_event", function (event) {
      //{"accountid":"2162866","state":1}
      var detail = event;

      //如果是自己在抢，需要隐藏qiangdidzhu_node节点
      //this.accountid表示这个节点挂接的accountid
      if (detail.accountid == this.accountid) {
        //console.log("detail.accountid"+detail.accountid)
        this.qiangdidzhu_node.active = false;
      }
      if (this.accountid == detail.accountid) {
        if (detail.state == qian_state.qian) {
          console.log("this.robIcon_Sp.active = true");
          this.robIcon_Sp.active = true;
        } else if (detail.state == qian_state.buqiang) {
          this.robnoIcon_Sp.active = true;
        } else {
          console.log("get rob value :" + detail.state);
        }
      }
    }.bind(this));
    this.node.on("playernode_changemaster_event", function (event) {
      var detail = event;
      this.robIcon_Sp.active = false;
      this.robnoIcon_Sp.active = false;
      if (detail == this.accountid) {
        this.masterIcon.active = true;
      }
    }.bind(this));

    // this.node.on("playernode_add_three_card",function(event){
    //   var detail = event //地主的accountid
    //   if(detail==this.accountid){
    //     //给地主发三张排

    //   }
    // }.bind(this))
  },
  start: function start() {},
  //这里初始化房间内位置节点信息(自己和其他玩家)
  //data玩家节点数据
  //index玩家在房间的位置索引
  init_data: function init_data(data, index) {
    console.log("init_data:" + JSON.stringify(data));
    //data:{"accountid":"2117836","nick_name":"tiny543","avatarUrl":"http://xxx","goldcount":1000}
    this.accountid = data.accountid;
    this.account_label.string = data.accountid;
    this.nickname_label.string = data.nick_name;
    this.globalcount_label.string = data.goldcount;
    this.cardlist_node = [];
    this.seat_index = index;
    if (data.isready == true) {
      this.readyimage.active = true;
    }

    //网络图片加载
    //     cc.loader.load({url: data.avatarUrl, type: 'jpg'},  (err, tex)=> {
    //     //cc.log('Should load a texture from RESTful API by specify the type: ' + (tex instanceof cc.Texture2D));
    //     let oldWidth = this.headImage.node.width;
    //     //console.log('old withd' + oldWidth);
    //     this.room_touxiang.spriteFrame = new cc.SpriteFrame(tex);
    //     let newWidth = this.headImage.node.width;
    //     //console.log('old withd' + newWidth);
    //     this.headImage.node.scale = oldWidth / newWidth;
    // });
    //这里根据传入的avarter来获取本地图像
    var str = data.avatarUrl;
    //console.log(str)
    var head_image_path = "UI/headimage/" + str;
    cc.loader.loadRes(head_image_path, cc.SpriteFrame, function (err, spriteFrame) {
      if (err) {
        console.log(err.message || err);
        return;
      }
      this.headimage.spriteFrame = spriteFrame;
    }.bind(this));

    //注册一个player_ready消息
    this.node.on("player_ready_notify", function (event) {
      console.log("player_ready_notify event", event);
      var detail = event;
      console.log("------player_ready_notify detail:" + detail);
      if (detail == this.accountid) {
        this.readyimage.active = true;
      }
    }.bind(this));

    //监听内部随可以抢地主消息,这个消息会发给每个playernode节点
    this.node.on("playernode_canrob_event", function (event) {
      var detail = event;
      console.log("------playernode_canrob_event detail:" + detail);
      if (detail == this.accountid) {
        this.qiangdidzhu_node.active = true;
        //this.tips_label.string ="正在抢地主" 
        this.time_label.string = "10";
        //开启一个定时器
      }
    }.bind(this));
    //?
    if (index == 1) {
      this.card_node.x = -this.card_node.x - 30;
    }
  },
  // update (dt) {},
  pushCard: function pushCard() {
    this.card_node.active = true;
    for (var i = 0; i < 17; i++) {
      var card = cc.instantiate(this.card_prefab);
      card.scale = 0.6;
      console.log(" this.card_node.parent.parent" + this.card_node.parent.parent.name);
      card.parent = this.card_node;
      //card.parent = this.node
      var height = card.height;
      card.y = (17 - 1) * 0.5 * height * 0.4 * 0.3 - height * 0.4 * 0.3 * i;
      card.x = 0;

      //console.log("call pushCard x:"+card.x+" y:"+card.y)
      this.cardlist_node.push(card);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVNjZW5lXFxwcmVmYWJzXFxwbGF5ZXJfbm9kZS5qcyJdLCJuYW1lcyI6WyJfbXlnb2xiYWwiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIm9iaiIsIl9fZXNNb2R1bGUiLCJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsImFjY291bnRfbGFiZWwiLCJMYWJlbCIsIm5pY2tuYW1lX2xhYmVsIiwicm9vbV90b3V4aWFuZyIsIlNwcml0ZSIsImdsb2JhbGNvdW50X2xhYmVsIiwiaGVhZGltYWdlIiwicmVhZHlpbWFnZSIsIk5vZGUiLCJvZmZsaW5laW1hZ2UiLCJjYXJkX25vZGUiLCJjYXJkX3ByZWZhYiIsIlByZWZhYiIsImNsb2NraW1hZ2UiLCJxaWFuZ2RpZHpodV9ub2RlIiwidGltZV9sYWJlbCIsInJvYmltYWdlX3NwIiwiU3ByaXRlRnJhbWUiLCJyb2Jub2ltYWdlX3NwIiwicm9iSWNvblNwIiwicm9iSWNvbl9TcCIsInJvYm5vSWNvbl9TcCIsIm1hc3Rlckljb24iLCJvbkxvYWQiLCJhY3RpdmUiLCJub2RlIiwib24iLCJldmVudCIsImJpbmQiLCJjb25zb2xlIiwibG9nIiwiYWNjb3VudGlkIiwibXlnbG9iYWwiLCJwbGF5ZXJEYXRhIiwiYWNjb3VudElEIiwicHVzaENhcmQiLCJkZXRhaWwiLCJzdGF0ZSIsInFpYW5fc3RhdGUiLCJxaWFuIiwiYnVxaWFuZyIsInN0YXJ0IiwiaW5pdF9kYXRhIiwiZGF0YSIsImluZGV4IiwiSlNPTiIsInN0cmluZ2lmeSIsInN0cmluZyIsIm5pY2tfbmFtZSIsImdvbGRjb3VudCIsImNhcmRsaXN0X25vZGUiLCJzZWF0X2luZGV4IiwiaXNyZWFkeSIsInN0ciIsImF2YXRhclVybCIsImhlYWRfaW1hZ2VfcGF0aCIsImxvYWRlciIsImxvYWRSZXMiLCJlcnIiLCJzcHJpdGVGcmFtZSIsIm1lc3NhZ2UiLCJ4IiwiaSIsImNhcmQiLCJpbnN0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R0FBRztNQUNkcEMsT0FBTyxDQUFDQyxHQUFHLENBQUMsK0JBQStCLEdBQUUsSUFBSSxDQUFDcEIsU0FBUyxDQUFDd0QsTUFBTSxDQUFDQSxNQUFNLENBQUNDLElBQUksQ0FBQztNQUMvRUosSUFBSSxDQUFDRyxNQUFNLEdBQUcsSUFBSSxDQUFDeEQsU0FBUztNQUM1QjtNQUNBLElBQUkwRCxNQUFNLEdBQUdMLElBQUksQ0FBQ0ssTUFBTTtNQUN4QkwsSUFBSSxDQUFDTSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxJQUFJLEdBQUcsR0FBR0QsTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUdBLE1BQU0sR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHTixDQUFDO01BQ3JFQyxJQUFJLENBQUNGLENBQUMsR0FBRyxDQUFDOztNQUVWO01BQ0EsSUFBSSxDQUFDWCxhQUFhLENBQUNvQixJQUFJLENBQUNQLElBQUksQ0FBQztJQUNqQztFQUNKO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbXlnbG9iYWwgZnJvbSBcIi4uLy4uL215Z29sYmFsLmpzXCJcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgYWNjb3VudF9sYWJlbDpjYy5MYWJlbCxcclxuICAgICAgICBuaWNrbmFtZV9sYWJlbDpjYy5MYWJlbCxcclxuICAgICAgICByb29tX3RvdXhpYW5nOmNjLlNwcml0ZSxcclxuICAgICAgICBnbG9iYWxjb3VudF9sYWJlbDpjYy5MYWJlbCxcclxuICAgICAgICBoZWFkaW1hZ2U6Y2MuU3ByaXRlLFxyXG4gICAgICAgIHJlYWR5aW1hZ2U6Y2MuTm9kZSxcclxuICAgICAgICBvZmZsaW5laW1hZ2U6Y2MuTm9kZSxcclxuICAgICAgICBjYXJkX25vZGU6Y2MuTm9kZSxcclxuICAgICAgICBjYXJkX3ByZWZhYjpjYy5QcmVmYWIsXHJcbiAgICAgICAgLy90aXBzX2xhYmVsOmNjLkxhYmVsLFxyXG4gICAgICAgIGNsb2NraW1hZ2U6Y2MuTm9kZSxcclxuICAgICAgICBxaWFuZ2RpZHpodV9ub2RlOmNjLk5vZGUsIC8v5oqi5Zyw5Li755qE54i26IqC54K5XHJcbiAgICAgICAgdGltZV9sYWJlbDpjYy5MYWJlbCxcclxuICAgICAgICByb2JpbWFnZV9zcDpjYy5TcHJpdGVGcmFtZSxcclxuICAgICAgICByb2Jub2ltYWdlX3NwOmNjLlNwcml0ZUZyYW1lLFxyXG4gICAgICAgIHJvYkljb25TcDogY2MuU3ByaXRlLFxyXG4gICAgICAgIHJvYkljb25fU3A6Y2MuTm9kZSxcclxuICAgICAgICByb2Jub0ljb25fU3A6Y2MuTm9kZSxcclxuICAgICAgICBtYXN0ZXJJY29uOmNjLk5vZGUsXHJcbiAgICB9LFxyXG5cclxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxyXG5cclxuICAgIG9uTG9hZCAoKSB7XHJcbiAgICAgIHRoaXMucmVhZHlpbWFnZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICB0aGlzLm9mZmxpbmVpbWFnZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICBcclxuICAgICAgLy/nm5HlkKzlvIDlp4vmuLjmiI/kuovku7Yo5a6i5oi356uv5Y+R57uZ5a6i5oi356uvKVxyXG4gICAgICB0aGlzLm5vZGUub24oXCJnYW1lc3RhcnRfZXZlbnRcIixmdW5jdGlvbihldmVudCl7XHJcbiAgICAgICAgdGhpcy5yZWFkeWltYWdlLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgIC8v57uZ5YW25LuW546p5a625Y+R54mM5LqL5Lu2XHJcbiAgICAgIHRoaXMubm9kZS5vbihcInB1c2hfY2FyZF9ldmVudFwiLGZ1bmN0aW9uKGV2ZW50KXtcclxuICAgICAgICBjb25zb2xlLmxvZyhcIm9uIHB1c2hfY2FyZF9ldmVudFwiKVxyXG4gICAgICAgIC8v6Ieq5bex5LiN5YaN5Y+R54mMXHJcbiAgICAgICAgaWYodGhpcy5hY2NvdW50aWQ9PW15Z2xvYmFsLnBsYXllckRhdGEuYWNjb3VudElEKXtcclxuICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMucHVzaENhcmQoKVxyXG4gICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICB0aGlzLm5vZGUub24oXCJwbGF5ZXJub2RlX3JvYl9zdGF0ZV9ldmVudFwiLGZ1bmN0aW9uKGV2ZW50KXtcclxuICAgICAgICAgIC8ve1wiYWNjb3VudGlkXCI6XCIyMTYyODY2XCIsXCJzdGF0ZVwiOjF9XHJcbiAgICAgICAgICB2YXIgZGV0YWlsID0gZXZlbnRcclxuICAgICAgXHJcbiAgICAgICAgICAvL+WmguaenOaYr+iHquW3seWcqOaKou+8jOmcgOimgemakOiXj3FpYW5nZGlkemh1X25vZGXoioLngrlcclxuICAgICAgICAgIC8vdGhpcy5hY2NvdW50aWTooajnpLrov5nkuKroioLngrnmjILmjqXnmoRhY2NvdW50aWRcclxuICAgICAgICAgIGlmKGRldGFpbC5hY2NvdW50aWQ9PXRoaXMuYWNjb3VudGlkKXtcclxuICAgICAgICAgICAgLy9jb25zb2xlLmxvZyhcImRldGFpbC5hY2NvdW50aWRcIitkZXRhaWwuYWNjb3VudGlkKVxyXG4gICAgICAgICAgICB0aGlzLnFpYW5nZGlkemh1X25vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgICBcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBpZih0aGlzLmFjY291bnRpZCA9PSBkZXRhaWwuYWNjb3VudGlkKXtcclxuICAgICAgICAgICAgaWYoZGV0YWlsLnN0YXRlPT1xaWFuX3N0YXRlLnFpYW4pe1xyXG4gICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJ0aGlzLnJvYkljb25fU3AuYWN0aXZlID0gdHJ1ZVwiKVxyXG4gICAgICAgICAgICAgIHRoaXMucm9iSWNvbl9TcC5hY3RpdmUgPSB0cnVlXHJcblxyXG4gICAgICAgICAgICB9ZWxzZSBpZihkZXRhaWwuc3RhdGU9PXFpYW5fc3RhdGUuYnVxaWFuZyl7XHJcbiAgICAgICAgICAgICAgdGhpcy5yb2Jub0ljb25fU3AuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICAgXHJcbiAgICAgICAgICAgIH1lbHNle1xyXG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZ2V0IHJvYiB2YWx1ZSA6XCIrZGV0YWlsLnN0YXRlKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgIFxyXG4gICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICB0aGlzLm5vZGUub24oXCJwbGF5ZXJub2RlX2NoYW5nZW1hc3Rlcl9ldmVudFwiLGZ1bmN0aW9uKGV2ZW50KXtcclxuICAgICAgICAgdmFyIGRldGFpbCA9IGV2ZW50IFxyXG4gICAgICAgICB0aGlzLnJvYkljb25fU3AuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgdGhpcy5yb2Jub0ljb25fU3AuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgaWYoZGV0YWlsPT10aGlzLmFjY291bnRpZCl7XHJcbiAgICAgICAgICAgIHRoaXMubWFzdGVySWNvbi5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICB9XHJcbiAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgIC8vIHRoaXMubm9kZS5vbihcInBsYXllcm5vZGVfYWRkX3RocmVlX2NhcmRcIixmdW5jdGlvbihldmVudCl7XHJcbiAgICAgIC8vICAgdmFyIGRldGFpbCA9IGV2ZW50IC8v5Zyw5Li755qEYWNjb3VudGlkXHJcbiAgICAgIC8vICAgaWYoZGV0YWlsPT10aGlzLmFjY291bnRpZCl7XHJcbiAgICAgIC8vICAgICAvL+e7meWcsOS4u+WPkeS4ieW8oOaOklxyXG5cclxuICAgICAgLy8gICB9XHJcbiAgICAgIC8vIH0uYmluZCh0aGlzKSlcclxuICAgIH0sXHJcblxyXG4gICAgc3RhcnQgKCkge1xyXG4gICAgICAgIFxyXG4gICAgfSxcclxuXHJcbiAgICAvL+i/memHjOWIneWni+WMluaIv+mXtOWGheS9jee9ruiKgueCueS/oeaBryjoh6rlt7Hlkozlhbbku5bnjqnlrrYpXHJcbiAgICAvL2RhdGHnjqnlrrboioLngrnmlbDmja5cclxuICAgIC8vaW5kZXjnjqnlrrblnKjmiL/pl7TnmoTkvY3nva7ntKLlvJVcclxuICAgIGluaXRfZGF0YShkYXRhLGluZGV4KXtcclxuICAgICAgY29uc29sZS5sb2coXCJpbml0X2RhdGE6XCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpICBcclxuICAgICAgLy9kYXRhOntcImFjY291bnRpZFwiOlwiMjExNzgzNlwiLFwibmlja19uYW1lXCI6XCJ0aW55NTQzXCIsXCJhdmF0YXJVcmxcIjpcImh0dHA6Ly94eHhcIixcImdvbGRjb3VudFwiOjEwMDB9XHJcbiAgICAgIHRoaXMuYWNjb3VudGlkID0gZGF0YS5hY2NvdW50aWRcclxuICAgICAgdGhpcy5hY2NvdW50X2xhYmVsLnN0cmluZyA9IGRhdGEuYWNjb3VudGlkXHJcbiAgICAgIHRoaXMubmlja25hbWVfbGFiZWwuc3RyaW5nID0gZGF0YS5uaWNrX25hbWVcclxuICAgICAgdGhpcy5nbG9iYWxjb3VudF9sYWJlbC5zdHJpbmcgPSBkYXRhLmdvbGRjb3VudFxyXG4gICAgICB0aGlzLmNhcmRsaXN0X25vZGUgPSBbXVxyXG4gICAgICB0aGlzLnNlYXRfaW5kZXggPSBpbmRleFxyXG4gICAgICBpZihkYXRhLmlzcmVhZHk9PXRydWUpe1xyXG4gICAgICAgIHRoaXMucmVhZHlpbWFnZS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC8v572R57uc5Zu+54mH5Yqg6L29XHJcbiAgICAvLyAgICAgY2MubG9hZGVyLmxvYWQoe3VybDogZGF0YS5hdmF0YXJVcmwsIHR5cGU6ICdqcGcnfSwgIChlcnIsIHRleCk9PiB7XHJcbiAgICAvLyAgICAgLy9jYy5sb2coJ1Nob3VsZCBsb2FkIGEgdGV4dHVyZSBmcm9tIFJFU1RmdWwgQVBJIGJ5IHNwZWNpZnkgdGhlIHR5cGU6ICcgKyAodGV4IGluc3RhbmNlb2YgY2MuVGV4dHVyZTJEKSk7XHJcbiAgICAvLyAgICAgbGV0IG9sZFdpZHRoID0gdGhpcy5oZWFkSW1hZ2Uubm9kZS53aWR0aDtcclxuICAgIC8vICAgICAvL2NvbnNvbGUubG9nKCdvbGQgd2l0aGQnICsgb2xkV2lkdGgpO1xyXG4gICAgLy8gICAgIHRoaXMucm9vbV90b3V4aWFuZy5zcHJpdGVGcmFtZSA9IG5ldyBjYy5TcHJpdGVGcmFtZSh0ZXgpO1xyXG4gICAgLy8gICAgIGxldCBuZXdXaWR0aCA9IHRoaXMuaGVhZEltYWdlLm5vZGUud2lkdGg7XHJcbiAgICAvLyAgICAgLy9jb25zb2xlLmxvZygnb2xkIHdpdGhkJyArIG5ld1dpZHRoKTtcclxuICAgIC8vICAgICB0aGlzLmhlYWRJbWFnZS5ub2RlLnNjYWxlID0gb2xkV2lkdGggLyBuZXdXaWR0aDtcclxuICAgIC8vIH0pO1xyXG4gICAgLy/ov5nph4zmoLnmja7kvKDlhaXnmoRhdmFydGVy5p2l6I635Y+W5pys5Zyw5Zu+5YOPXHJcbiAgICB2YXIgc3RyID0gZGF0YS5hdmF0YXJVcmxcclxuICAgIC8vY29uc29sZS5sb2coc3RyKVxyXG4gICAgdmFyIGhlYWRfaW1hZ2VfcGF0aCA9IFwiVUkvaGVhZGltYWdlL1wiICsgc3RyXHJcbiAgICBjYy5sb2FkZXIubG9hZFJlcyhoZWFkX2ltYWdlX3BhdGgsY2MuU3ByaXRlRnJhbWUsZnVuY3Rpb24oZXJyLHNwcml0ZUZyYW1lKcKge1xyXG4gICAgICAgIGlmIChlcnIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coZXJyLm1lc3NhZ2UgfHwgZXJyKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH3CoCDCoCDCoCDCoCDCoCBcclxuICAgICAgICAgdGhpcy5oZWFkaW1hZ2Uuc3ByaXRlRnJhbWUgPSBzcHJpdGVGcmFtZTvCoCDCoCDCoCDCoCBcclxuICAgICAgICB9LmJpbmQodGhpcykpO1xyXG5cclxuICAgIC8v5rOo5YaM5LiA5LiqcGxheWVyX3JlYWR55raI5oGvXHJcbiAgICB0aGlzLm5vZGUub24oXCJwbGF5ZXJfcmVhZHlfbm90aWZ5XCIsZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgIGNvbnNvbGUubG9nKFwicGxheWVyX3JlYWR5X25vdGlmeSBldmVudFwiLGV2ZW50KVxyXG4gICAgICAgICAgICB2YXIgZGV0YWlsID0gZXZlbnRcclxuICAgICAgICAgICAgY29uc29sZS5sb2coXCItLS0tLS1wbGF5ZXJfcmVhZHlfbm90aWZ5IGRldGFpbDpcIitkZXRhaWwpXHJcbiAgICAgICAgICAgIGlmKGRldGFpbD09dGhpcy5hY2NvdW50aWQpe1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZWFkeWltYWdlLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgLy/nm5HlkKzlhoXpg6jpmo/lj6/ku6XmiqLlnLDkuLvmtojmga8s6L+Z5Liq5raI5oGv5Lya5Y+R57uZ5q+P5LiqcGxheWVybm9kZeiKgueCuVxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcInBsYXllcm5vZGVfY2Fucm9iX2V2ZW50XCIsZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICB2YXIgZGV0YWlsID0gZXZlbnRcclxuICAgICAgICAgICAgY29uc29sZS5sb2coXCItLS0tLS1wbGF5ZXJub2RlX2NhbnJvYl9ldmVudCBkZXRhaWw6XCIrZGV0YWlsKVxyXG4gICAgICAgICAgICBpZihkZXRhaWw9PXRoaXMuYWNjb3VudGlkKXtcclxuICAgICAgICAgICAgICB0aGlzLnFpYW5nZGlkemh1X25vZGUuYWN0aXZlPXRydWVcclxuICAgICAgICAgICAgICAvL3RoaXMudGlwc19sYWJlbC5zdHJpbmcgPVwi5q2j5Zyo5oqi5Zyw5Li7XCIgXHJcbiAgICAgICAgICAgICAgdGhpcy50aW1lX2xhYmVsLnN0cmluZz1cIjEwXCJcclxuICAgICAgICAgICAgICAvL+W8gOWQr+S4gOS4quWumuaXtuWZqFxyXG5cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuICAgICAgICAvLz9cclxuICAgICAgICBpZihpbmRleD09MSl7XHJcbiAgICAgICAgICB0aGlzLmNhcmRfbm9kZS54ID0gLXRoaXMuY2FyZF9ub2RlLnggLSAzMFxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgLy8gdXBkYXRlIChkdCkge30sXHJcbiAgICBwdXNoQ2FyZCgpe1xyXG4gICAgICAgIFxyXG4gICAgICAgIHRoaXMuY2FyZF9ub2RlLmFjdGl2ZSA9IHRydWUgXHJcbiAgICAgICAgZm9yKHZhciBpPTA7aTwxNztpKyspe1xyXG4gICAgICAgICAgICB2YXIgY2FyZCA9IGNjLmluc3RhbnRpYXRlKHRoaXMuY2FyZF9wcmVmYWIpXHJcbiAgICAgICAgICAgIGNhcmQuc2NhbGU9MC42XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiIHRoaXMuY2FyZF9ub2RlLnBhcmVudC5wYXJlbnRcIisgdGhpcy5jYXJkX25vZGUucGFyZW50LnBhcmVudC5uYW1lKVxyXG4gICAgICAgICAgICBjYXJkLnBhcmVudCA9IHRoaXMuY2FyZF9ub2RlXHJcbiAgICAgICAgICAgIC8vY2FyZC5wYXJlbnQgPSB0aGlzLm5vZGVcclxuICAgICAgICAgICAgdmFyIGhlaWdodCA9IGNhcmQuaGVpZ2h0XHJcbiAgICAgICAgICAgIGNhcmQueSA9ICgxNyAtIDEpICogMC41ICogaGVpZ2h0ICogMC40ICogMC4zIC0gaGVpZ2h0ICogMC40ICogMC4zICogaTtcclxuICAgICAgICAgICAgY2FyZC54ID0gMFxyXG4gICAgICAgICAgIFxyXG4gICAgICAgICAgICAvL2NvbnNvbGUubG9nKFwiY2FsbCBwdXNoQ2FyZCB4OlwiK2NhcmQueCtcIiB5OlwiK2NhcmQueSlcclxuICAgICAgICAgICAgdGhpcy5jYXJkbGlzdF9ub2RlLnB1c2goY2FyZClcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG59KTtcclxuIl19
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVNjZW5lXFxnYW1laW5nVUkuanMiXSwibmFtZXMiOlsiX215Z29sYmFsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJnYW1laW5nVUkiLCJOb2RlIiwiY2FyZF9wcmVmYWIiLCJQcmVmYWIiLCJyb2JVSSIsImJvdHRvbV9jYXJkX3Bvc19ub2RlIiwicGxheWluZ1VJX25vZGUiLCJ0aXBzTGFiZWwiLCJMYWJlbCIsIm9uTG9hZCIsImNhcmRzX25vZHMiLCJjYXJkX3dpZHRoIiwicm9iX3BsYXllcl9hY2NvdW50aWQiLCJmYXBhaV9lbmQiLCJib3R0b21fY2FyZCIsImJvdHRvbV9jYXJkX2RhdGEiLCJjaG9vc2VfY2FyZF9kYXRhIiwib3V0Y2FyX3pvbmUiLCJwdXNoX2NhcmRfdG1wIiwibXlnbG9iYWwiLCJzb2NrZXQiLCJvblB1c2hDYXJkcyIsImRhdGEiLCJjb25zb2xlIiwibG9nIiwiSlNPTiIsInN0cmluZ2lmeSIsImNhcmRfZGF0YSIsImN1cl9pbmRleF9jYXJkIiwibGVuZ3RoIiwicHVzaENhcmQiLCJpc29wZW5fc291bmQiLCJmYXBhaV9hdWRpb0lEIiwic2NoZWR1bGVPbmNlIiwiX3J1bmFjdGl2ZV9wdXNoY2FyZCIsImJpbmQiLCJub2RlIiwicGFyZW50IiwiZW1pdCIsIm9uQ2FuUm9iU3RhdGUiLCJwbGF5ZXJEYXRhIiwiYWNjb3VudElEIiwiYWN0aXZlIiwib25DYW5DaHVDYXJkIiwiY2xlYXJPdXRab25lIiwib25PdGhlclBsYXllckNodUNhcmQiLCJhY2NvdW50aWQiLCJnYW1lU2NlbmVfc2NyaXB0IiwiZ2V0Q29tcG9uZW50Iiwib3V0Q2FyZF9ub2RlIiwiZ2V0VXNlck91dENhcmRQb3NCeUFjY291bnQiLCJub2RlX2NhcmRzIiwiaSIsImNhcmRzIiwiY2FyZCIsImluc3RhbnRpYXRlIiwic2hvd0NhcmRzIiwicHVzaCIsImFwcGVuZE90aGVyQ2FyZHNUb091dFpvbmUiLCJvbiIsInNob3dfZGF0YSIsImNhbGxfZGF0YSIsInJ1biIsImNhbGxGdW5jIiwidGFyZ2V0IiwiYWN0aXZlZGF0YSIsInNob3dfY2FyZCIsInJ1bkFjdGlvbiIsInNlcXVlbmNlIiwicm90YXRlQnkiLCJzY2FsZUJ5IiwiYXVkaW9FbmdpbmUiLCJwbGF5IiwidXJsIiwicmF3IiwibWFzdGVyX2FjY291bnRpZCIsInB1c2hUaHJlZUNhcmQiLCJldmVudCIsImRldGFpbCIsImNhcmRpZCIsInNwbGljZSIsInN0YXJ0Iiwic3RvcCIsInNlbmRldmVudCIsIm1vdmVfbm9kZSIsIm5ld3giLCJ4IiwiYWN0aW9uIiwibW92ZVRvIiwidjIiLCJzb3J0Q2FyZCIsInNvcnQiLCJ5IiwiYSIsImIiLCJoYXNPd25Qcm9wZXJ0eSIsInZhbHVlIiwia2luZyIsInRpbWVvdXQiLCJzZXRUaW1lb3V0IiwiekluZGV4Iiwid2lkdGgiLCJzY2FsZSIsImRpX2NhcmQiLCJwb3NpdGlvbiIsInNjaGVkdWxlUHVzaFRocmVlQ2FyZCIsImxhc3RfY2FyZF94IiwiZGVzdG9yeUNhcmQiLCJjaG9vc2VfY2FyZCIsImRlc3Ryb3lfY2FyZCIsImoiLCJjYXJkX2lkIiwicmVtb3ZlRnJvbVBhcmVudCIsImFwcGVuZENhcmRzVG9PdXRab25lIiwidXBkYXRlQ2FyZHMiLCJjaGlsZHJlbiIsImRlc3Ryb3kiLCJyZW1vdmVBbGxDaGlsZHJlbiIsInB1c2hDYXJkU29ydCIsInlvZmZzZXQiLCJhZGRDaGlsZCIsInpQb2ludCIsImNhcmROb2RlIiwiZ2V0Q2hpbGRyZW4iLCJzZXRTY2FsZSIsInNldFBvc2l0aW9uIiwiemVyb1BvaW50IiwicGxheVB1c2hDYXJkU291bmQiLCJjYXJkX25hbWUiLCJDYXJkc1ZhbHVlIiwib25lIiwibmFtZSIsIm9uQnV0dG9uQ2xpY2siLCJjdXN0b21EYXRhIiwicmVxdWVzdFJvYlN0YXRlIiwicWlhbl9zdGF0ZSIsInFpYW4iLCJidXFpYW5nIiwicmVxdWVzdF9idWNodV9jYXJkIiwic3RyaW5nIiwicmVxdWVzdF9jaHVfY2FyZCIsImVyciIsIm1zZyIsImNhcmR2YWx1ZSIsImFjY291bnQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsU0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQXdDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsZ0JBQUFBLEdBQUE7QUFFeENFLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDUkMsU0FBUyxFQUFFSixFQUFFLENBQUNLLElBQUk7SUFDbEJDLFdBQVcsRUFBQ04sRUFBRSxDQUFDTyxNQUFNO0lBQ3JCQyxLQUFLLEVBQUNSLEVBQUUsQ0FBQ0ssSUFBSTtJQUNiSSxvQkFBb0IsRUFBQ1QsRUFBRSxDQUFDSyxJQUFJO0lBQzVCSyxjQUFjLEVBQUNWLEVBQUUsQ0FBQ0ssSUFBSTtJQUN0Qk0sU0FBUyxFQUFDWCxFQUFFLENBQUNZLEtBQUssQ0FBRTtFQUV4QixDQUFDO0VBRURDLE1BQU0sV0FBQUEsT0FBQSxFQUFJO0lBQ047SUFDQSxJQUFJLENBQUNDLFVBQVUsR0FBRyxFQUFFO0lBQ3BCLElBQUksQ0FBQ0MsVUFBVSxHQUFHLENBQUM7SUFDbkI7SUFDQSxJQUFJLENBQUNDLG9CQUFvQixHQUFHLENBQUM7SUFDN0I7SUFDQSxJQUFJLENBQUNDLFNBQVMsR0FBRyxLQUFLO0lBQ3RCO0lBQ0EsSUFBSSxDQUFDQyxXQUFXLEdBQUcsRUFBRTtJQUNyQjtJQUNBLElBQUksQ0FBQ0MsZ0JBQWdCLEdBQUMsRUFBRTtJQUN4QixJQUFJLENBQUNDLGdCQUFnQixHQUFDLEVBQUU7SUFDeEIsSUFBSSxDQUFDQyxXQUFXLEdBQUcsRUFBRTtJQUVyQixJQUFJLENBQUNDLGFBQWEsR0FBRyxFQUFFO0lBQ3ZCO0lBQ0FDLG9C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TSxHQUFHLEtBQUs7WUFDbEM7WUFDQTtZQUNBO1lBQ0EsSUFBSSxDQUFDcUYsaUJBQWlCLENBQUN6RyxJQUFJLENBQUN5SCxTQUFTLENBQUNaLElBQUksQ0FBQztZQUMzQyxJQUFJLENBQUN4QixXQUFXLENBQUNyRixJQUFJLENBQUMwSCxPQUFPLEVBQUMsSUFBSSxDQUFDaEksZ0JBQWdCLENBQUM7WUFDcEQsSUFBSSxDQUFDQSxnQkFBZ0IsR0FBRyxFQUFFO1VBRTlCO1FBRUosQ0FBQyxDQUFDbUIsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ2I7UUFDQTtNQUNKLEtBQUssU0FBUztRQUNWO01BQ0w7UUFDSTtJQUFLO0VBRWpCO0FBR0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbXlnbG9iYWwgZnJvbSBcIi4uLy4uL215Z29sYmFsLmpzXCJcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgZ2FtZWluZ1VJOiBjYy5Ob2RlLFxyXG4gICAgICAgIGNhcmRfcHJlZmFiOmNjLlByZWZhYixcclxuICAgICAgICByb2JVSTpjYy5Ob2RlLFxyXG4gICAgICAgIGJvdHRvbV9jYXJkX3Bvc19ub2RlOmNjLk5vZGUsXHJcbiAgICAgICAgcGxheWluZ1VJX25vZGU6Y2MuTm9kZSxcclxuICAgICAgICB0aXBzTGFiZWw6Y2MuTGFiZWwsIC8v546p5a625Ye654mM5LiN5ZCI5rOV55qEdGlwc1xyXG4gICAgXHJcbiAgICB9LFxyXG5cclxuICAgIG9uTG9hZCAoKSB7XHJcbiAgICAgICAgLy/oh6rlt7HniYzliJfooaggXHJcbiAgICAgICAgdGhpcy5jYXJkc19ub2RzID0gW11cclxuICAgICAgICB0aGlzLmNhcmRfd2lkdGggPSAwXHJcbiAgICAgICAgLy/lvZPliY3lj6/ku6XmiqLlnLDkuLvnmoRhY2NvdW50aWRcclxuICAgICAgICB0aGlzLnJvYl9wbGF5ZXJfYWNjb3VudGlkID0gMFxyXG4gICAgICAgIC8v5Y+R54mM5Yqo55S75piv5ZCm57uT5p2fXHJcbiAgICAgICAgdGhpcy5mYXBhaV9lbmQgPSBmYWxzZVxyXG4gICAgICAgIC8v5bqV54mM5pWw57uEXHJcbiAgICAgICAgdGhpcy5ib3R0b21fY2FyZCA9IFtdXHJcbiAgICAgICAgLy/lupXniYznmoRqc29u5a+56LGh5pWw5o2uXHJcbiAgICAgICAgdGhpcy5ib3R0b21fY2FyZF9kYXRhPVtdXHJcbiAgICAgICAgdGhpcy5jaG9vc2VfY2FyZF9kYXRhPVtdXHJcbiAgICAgICAgdGhpcy5vdXRjYXJfem9uZSA9IFtdXHJcblxyXG4gICAgICAgIHRoaXMucHVzaF9jYXJkX3RtcCA9IFtdXHJcbiAgICAgICAgLy/nm5HlkKzmnI3liqHlmag65LiL5Y+R54mM5raI5oGvXHJcbiAgICAgICAgbXlnbG9iYWwuc29ja2V0Lm9uUHVzaENhcmRzKGZ1bmN0aW9uKGRhdGEpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9uUHVzaENhcmRzXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgIHRoaXMuY2FyZF9kYXRhID0gZGF0YVxyXG4gICAgICAgICAgICB0aGlzLmN1cl9pbmRleF9jYXJkID0gZGF0YS5sZW5ndGggLSAxXHJcbiAgICAgICAgICAgIHRoaXMucHVzaENhcmQoZGF0YSlcclxuICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgIC8v5b6q546v5pKt5pS+5Y+R54mM6Z+z5pWIXHJcbiAgICAgICAgICAgICAgIC8vIHRoaXMuZmFwYWlfYXVkaW9JRCA9IGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC9mYXBhaTEubXAzXCIpLHRydWUpXHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInN0YXJ0IGZhcGFpX2F1ZGlvSURcIit0aGlzLmZhcGFpX2F1ZGlvSUQpIFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAvL+W3pui+ueenu+WKqOWumuaXtuWZqFxyXG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLl9ydW5hY3RpdmVfcHVzaGNhcmQuYmluZCh0aGlzKSwwLjMpXHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5wYXJlbnQuZW1pdChcInB1c2hjYXJkX290aGVyX2V2ZW50XCIpXHJcbiAgICAgICAgICAgXHJcbiAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG5cclxuICAgICAgICAvL+ebkeWQrOacjeWKoeWZqDrpgJrnn6XmiqLlnLDkuLvmtojmga8s5pi+56S655u45bqU55qEVUlcclxuICAgICAgICBteWdsb2JhbC5zb2NrZXQub25DYW5Sb2JTdGF0ZShmdW5jdGlvbihkYXRhKXtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coXCJvbkNhblJvYlN0YXRlXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgIC8v6L+Z6YeM6ZyA6KaBMuS4quWPmOmHj+adoeS7tu+8muiHquW3seaYr+S4i+S4gOS4quaKouWcsOS4u++8jDLlj5HniYzliqjnlLvnu5PmnZ9cclxuICAgICAgICAgICAgdGhpcy5yb2JfcGxheWVyX2FjY291bnRpZCA9IGRhdGFcclxuICAgICAgICAgICAgaWYoZGF0YT09bXlnbG9iYWwucGxheWVyRGF0YS5hY2NvdW50SUQgJiYgdGhpcy5mYXBhaV9lbmQ9PXRydWUpe1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yb2JVSS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIFxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuICAgICAgICBcclxuICAgICAgICAvL+ebkeWQrOacjeWKoeWZqOWPr+S7peWHuueJjOa2iOaBr1xyXG4gICAgICAgIG15Z2xvYmFsLnNvY2tldC5vbkNhbkNodUNhcmQoZnVuY3Rpb24oZGF0YSl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwib25DYW5Sb2JTdGF0ZVwiK0pTT04uc3RyaW5naWZ5KGRhdGEpKVxyXG4gICAgICAgICAgICAvL+WIpOaWreaYr+S4jeaYr+iHquW3seiDveWHuueJjFxyXG4gICAgICAgICAgICBpZihkYXRhPT1teWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRCl7XHJcbiAgICAgICAgICAgICAgICAvL+WFiOa4heeQhuWHuueJjOWMuuWfn1xyXG4gICAgICAgICAgICAgICAgdGhpcy5jbGVhck91dFpvbmUobXlnbG9iYWwucGxheWVyRGF0YS5hY2NvdW50SUQpXHJcbiAgICAgICAgICAgICAgICAvL+WFiOaKiuiHquW3seWHuueJjOWIl+ihqOe9ruepulxyXG4gICAgICAgICAgICAgICAgLy90aGlzLmNob29zZV9jYXJkX2RhdGE9W11cclxuICAgICAgICAgICAgICAgIC8v5pi+56S65Y+v5Lul5Ye654mM55qEVUlcclxuICAgICAgICAgICAgICAgIHRoaXMucGxheWluZ1VJX25vZGUuYWN0aXZlID0gdHJ1ZVxyXG5cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSlcclxuXHJcbiAgICAgICAgLy/nm5HlkKzmnI3liqHlmajvvJrlhbbku5bnjqnlrrblh7rniYzmtojmga9cclxuICAgICAgICBteWdsb2JhbC5zb2NrZXQub25PdGhlclBsYXllckNodUNhcmQoZnVuY3Rpb24oZGF0YSl7XHJcbiAgICAgICAgICAgIC8ve1wiYWNjb3VudGlkXCI6XCIyMzU3NTQwXCIsXCJjYXJkc1wiOlt7XCJjYXJkaWRcIjo0LFwiY2FyZF9kYXRhXCI6e1wiaW5kZXhcIjo0LFwidmFsdWVcIjoxLFwic2hhcGVcIjoxfX1dfVxyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9uT3RoZXJQbGF5ZXJDaHVDYXJkXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcblxyXG4gICAgICAgICAgICB2YXIgYWNjb3VudGlkID0gZGF0YS5hY2NvdW50aWRcclxuICAgICAgICAgICAgdmFyIGdhbWVTY2VuZV9zY3JpcHQgPSB0aGlzLm5vZGUucGFyZW50LmdldENvbXBvbmVudChcImdhbWVTY2VuZVwiKVxyXG4gICAgICAgICAgICAvL+iOt+WPluWHuueJjOWMuuWfn+iKgueCuVxyXG4gICAgICAgICAgICB2YXIgb3V0Q2FyZF9ub2RlID0gZ2FtZVNjZW5lX3NjcmlwdC5nZXRVc2VyT3V0Q2FyZFBvc0J5QWNjb3VudChhY2NvdW50aWQpXHJcbiAgICAgICAgICAgIGlmKG91dENhcmRfbm9kZT09bnVsbCl7XHJcbiAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgdmFyIG5vZGVfY2FyZHMgPSBbXVxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPGRhdGEuY2FyZHMubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgICAgICB2YXIgY2FyZCA9IGNjLmluc3RhbnRpYXRlKHRoaXMuY2FyZF9wcmVmYWIpXHJcbiAgICAgICAgICAgICAgICBjYXJkLmdldENvbXBvbmVudChcImNhcmRcIikuc2hvd0NhcmRzKGRhdGEuY2FyZHNbaV0uY2FyZF9kYXRhLG15Z2xvYmFsLnBsYXllckRhdGEuYWNjb3VudElEKVxyXG4gICAgICAgICAgICAgICAgbm9kZV9jYXJkcy5wdXNoKGNhcmQpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5hcHBlbmRPdGhlckNhcmRzVG9PdXRab25lKG91dENhcmRfbm9kZSxub2RlX2NhcmRzLDApXHJcblxyXG4gICAgICAgICAgICBcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIC8v5YaF6YOo5LqL5Lu2OuaYvuekuuW6leeJjOS6i+S7tixkYXRh5piv5LiJ5byg5bqV54mM5pWw5o2uXHJcbiAgICAgICAgdGhpcy5ub2RlLm9uKFwic2hvd19ib3R0b21fY2FyZF9ldmVudFwiLGZ1bmN0aW9uKGRhdGEpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS1zaG93X2JvdHRvbV9jYXJkX2V2ZW50XCIsK2RhdGEpXHJcbiAgICAgICAgICBcclxuICAgICAgICAgICAgdGhpcy5ib3R0b21fY2FyZF9kYXRhID0gZGF0YVxyXG4gICAgICAgICAgICBcclxuICAgICAgICAgICAgZm9yKHZhciBpPTA7aTxkYXRhLmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIGNhcmQgPSB0aGlzLmJvdHRvbV9jYXJkW2ldXHJcbiAgICAgICAgICAgICAgICB2YXIgc2hvd19kYXRhID0gZGF0YVtpXVxyXG4gICAgICAgICAgICAgICAgdmFyIGNhbGxfZGF0YSA9IHtcclxuICAgICAgICAgICAgICAgICAgICBcIm9ialwiOmNhcmQsXHJcbiAgICAgICAgICAgICAgICAgICAgXCJkYXRhXCI6c2hvd19kYXRhLFxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJib3R0b20gc2hvd19kYXRhOlwiK0pTT04uc3RyaW5naWZ5KHNob3dfZGF0YSkpXHJcbiAgICAgICAgICAgICAgICB2YXIgcnVuID0gIGNjLmNhbGxGdW5jKGZ1bmN0aW9uKHRhcmdldCxhY3RpdmVkYXRhKXtcclxuICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgIHZhciBzaG93X2NhcmQgPSBhY3RpdmVkYXRhLm9ialxyXG4gICAgICAgICAgICAgICAgICAgIHZhciBzaG93X2RhdGEgPSBhY3RpdmVkYXRhLmRhdGFcclxuICAgICAgICAgICAgICAgICAgICAvL2NvbnNvbGUubG9nKFwiY2MuY2FsbEZ1bmM6XCIrSlNPTi5zdHJpbmdpZnkoc2hvd19kYXRhKSlcclxuICAgICAgICAgICAgICAgICAgICBzaG93X2NhcmQuZ2V0Q29tcG9uZW50KFwiY2FyZFwiKS5zaG93Q2FyZHMoc2hvd19kYXRhKVxyXG4gICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICB9LHRoaXMsY2FsbF9kYXRhKVxyXG5cclxuICAgICAgICAgICAgICAgIGNhcmQucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGNjLnJvdGF0ZUJ5KDAsMCwxODApLGNjLnJvdGF0ZUJ5KDAuMiwwLC05MCksIHJ1bixcclxuICAgICAgICAgICAgICAgIGNjLnJvdGF0ZUJ5KDAuMiwwLC05MCksY2Muc2NhbGVCeSgxLCAxLjIpKSk7XHJcbiAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvc3RhcnQubXAzXCIpKSBcclxuICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC8vdGhpcy5ub2RlLnBhcmVudC5lbWl0KFwiY2hhbmdlX3Jvb21fc3RhdGVfZXZlbnRcIixSb29tU3RhdGUuUk9PTV9QTEFZSU5HKVxyXG4gICAgICAgICAgICAvL+WmguaenOiHquW3seWcsOS4u++8jOe7meWKoOS4iuS4ieW8oOW6leeJjFxyXG4gICAgICAgICAgICBpZihteWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRD09bXlnbG9iYWwucGxheWVyRGF0YS5tYXN0ZXJfYWNjb3VudGlkKXtcclxuICAgICAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMucHVzaFRocmVlQ2FyZC5iaW5kKHRoaXMpLDAuMilcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBcclxuICAgICAgICAgICAgICBcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIC8v5rOo5YaM55uR5ZCs5LiA5Liq6YCJ5oup54mM5raI5oGvIFxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcImNob29zZV9jYXJkX2V2ZW50XCIsZnVuY3Rpb24oZXZlbnQpe1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcImNob29zZV9jYXJkX2V2ZW50OlwiK0pTT04uc3RyaW5naWZ5KGV2ZW50KSlcclxuICAgICAgICAgICAgdmFyIGRldGFpbCA9IGV2ZW50XHJcbiAgICAgICAgICAgIHRoaXMuY2hvb3NlX2NhcmRfZGF0YS5wdXNoKGRldGFpbClcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5vbihcInVuY2hvb3NlX2NhcmRfZXZlbnRcIixmdW5jdGlvbihldmVudCl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidW5jaG9vc2VfY2FyZF9ldmVudDpcIisgZXZlbnQpXHJcbiAgICAgICAgICAgIHZhciBkZXRhaWwgPSBldmVudFxyXG4gICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMuY2hvb3NlX2NhcmRfZGF0YS5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgIGlmKHRoaXMuY2hvb3NlX2NhcmRfZGF0YVtpXS5jYXJkaWQ9PWRldGFpbCl7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jaG9vc2VfY2FyZF9kYXRhLnNwbGljZShpLDEpXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBzdGFydCAoKSB7XHJcbiAgICAgXHJcbiAgICB9LFxyXG5cclxuICAgIC8v5aSE55CG5Y+R54mM55qE5pWI5p6cXHJcbiAgICBfcnVuYWN0aXZlX3B1c2hjYXJkKCl7XHJcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcIl9ydW5hY3RpdmVfcHVzaGNhcmQ6XCIrdGhpcy5jdXJfaW5kZXhfY2FyZClcclxuICAgICAgICBpZih0aGlzLmN1cl9pbmRleF9jYXJkIDwgMCl7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwicHVzaGNhcmQgZW5kXCIpXHJcbiAgICAgICAgICAgIC8v5Y+R54mM5Yqo55S75a6M5oiQ77yM5pi+56S65oqi5Zyw5Li75oyJ6ZKuXHJcbiAgICAgICAgICAgIC8vdGhpcy5yb2JVSS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuZmFwYWlfZW5kID0gdHJ1ZVxyXG4gICAgICAgICAgICBpZih0aGlzLnJvYl9wbGF5ZXJfYWNjb3VudGlkPT1teWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRCl7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJvYlVJLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgIC8vY29uc29sZS5sb2coXCJzdGFydCBmYXBhaV9hdWRpb0lEXCIrdGhpcy5mYXBhaV9hdWRpb0lEKSBcclxuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3AodGhpcy5mYXBhaV9hdWRpb0lEKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgXHJcblxyXG4gICAgICAgICAgICAgIC8v6YCa55+lZ2FtZXNjZW5l6IqC54K577yM5YCS6K6h5pe2XHJcbiAgICAgICAgICAgIHZhciBzZW5kZXZlbnQgPSB0aGlzLnJvYl9wbGF5ZXJfYWNjb3VudGlkXHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5wYXJlbnQuZW1pdChcImNhbnJvYl9ldmVudFwiLHNlbmRldmVudClcclxuXHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy/ljp/mnInpgLvovpEgIFxyXG4gICAgICAgIC8vIHZhciBtb3ZlX25vZGUgPSB0aGlzLmNhcmRzX25vZHNbdGhpcy5jdXJfaW5kZXhfY2FyZF1cclxuICAgICAgICAvLyBtb3ZlX25vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIC8vIHZhciBuZXd4ID0gbW92ZV9ub2RlLnggKyAodGhpcy5jYXJkX3dpZHRoICogMC40KnRoaXMuY3VyX2luZGV4X2NhcmQpIC0gKHRoaXMuY2FyZF93aWR0aCAqIDAuNClcclxuICAgICAgICAvLyB2YXIgYWN0aW9uID0gY2MubW92ZVRvKDAuMSwgY2MudjIobmV3eCwgLTI1MCkpO1xyXG4gICAgICAgIC8vIG1vdmVfbm9kZS5ydW5BY3Rpb24oYWN0aW9uKVxyXG4gICAgICAgIC8vIHRoaXMuY3VyX2luZGV4X2NhcmQtLVxyXG4gICAgICAgIC8vIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMuX3J1bmFjdGl2ZV9wdXNoY2FyZC5iaW5kKHRoaXMpLDAuMylcclxuXHJcbiAgICAgICAgXHJcbiAgICAgICAgdmFyIG1vdmVfbm9kZSA9IHRoaXMuY2FyZHNfbm9kc1t0aGlzLmNhcmRzX25vZHMubGVuZ3RoLXRoaXMuY3VyX2luZGV4X2NhcmQtMV1cclxuICAgICAgICBtb3ZlX25vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIHRoaXMucHVzaF9jYXJkX3RtcC5wdXNoKG1vdmVfbm9kZSlcclxuICAgICAgICB0aGlzLmZhcGFpX2F1ZGlvSUQgPSBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvZmFwYWkxLm1wM1wiKSlcclxuICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMucHVzaF9jYXJkX3RtcC5sZW5ndGgtMTtpKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIG1vdmVfbm9kZSA9IHRoaXMucHVzaF9jYXJkX3RtcFtpXVxyXG4gICAgICAgICAgICAgICAgdmFyIG5ld3ggPSBtb3ZlX25vZGUueCAtICh0aGlzLmNhcmRfd2lkdGggKiAwLjQpXHJcbiAgICAgICAgICAgICAgICB2YXIgYWN0aW9uID0gY2MubW92ZVRvKDAuMSwgY2MudjIobmV3eCwgLTI1MCkpO1xyXG4gICAgICAgICAgICAgICAgbW92ZV9ub2RlLnJ1bkFjdGlvbihhY3Rpb24pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIFxyXG4gICAgICAgIHRoaXMuY3VyX2luZGV4X2NhcmQtLVxyXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMuX3J1bmFjdGl2ZV9wdXNoY2FyZC5iaW5kKHRoaXMpLDAuMylcclxuICAgIH0sXHJcbiBcclxuICAgIC8v5a+554mM5o6S5bqPXHJcbiAgICBzb3J0Q2FyZCgpe1xyXG4gICAgICAgIHRoaXMuY2FyZHNfbm9kcy5zb3J0KGZ1bmN0aW9uKHgseSl7XHJcbiAgICAgICAgICAgIHZhciBhID0geC5nZXRDb21wb25lbnQoXCJjYXJkXCIpLmNhcmRfZGF0YTtcclxuICAgICAgICAgICAgdmFyIGIgPSB5LmdldENvbXBvbmVudChcImNhcmRcIikuY2FyZF9kYXRhO1xyXG5cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ3ZhbHVlJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgndmFsdWUnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuICBiLnZhbHVlLWEudmFsdWU7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSAmJiAhYi5oYXNPd25Qcm9wZXJ0eSgna2luZycpKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gLTE7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKCFhLmhhc093blByb3BlcnR5KCdraW5nJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgna2luZycpKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gMTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoYS5oYXNPd25Qcm9wZXJ0eSgna2luZycpICYmIGIuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuICBiLmtpbmctYS5raW5nO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSlcclxuICAgICAgICAvL3ZhciB4ID0gdGhpcy5jYXJkc19ub2RzWzBdLng7XHJcbiAgICAgICAgLy/ov5nph4zkvb/nlKjlm7rlrprlnZDmoIfvvIzlm6DkuLrlj5Z0aGlzLmNhcmRzX25vZHNbMF0ueGvlj6/og73mjpLluo/kuLrlrozmiJDvvIzlr7zoh7R46ZSZ6K+vXHJcbiAgICAgICAgLy/miYDku6XlgZoxMDAw5q+r56eS55qE5bu25pe2XHJcbiAgICAgICAgdmFyIHRpbWVvdXQgPSAxMDAwXHJcbiAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICAvL3ZhciB4ID0gLTQxNy42IFxyXG4gICAgICAgICAgICB2YXIgeCA9IHRoaXMuY2FyZHNfbm9kc1swXS54O1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcInNvcnQgeDpcIisgeClcclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmNhcmRzX25vZHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgICAgIHZhciBjYXJkID0gdGhpcy5jYXJkc19ub2RzW2ldO1xyXG4gICAgICAgICAgICAgICAgY2FyZC56SW5kZXggPSBpOyAvL+iuvue9rueJjOeahOWPoOWKoOasoeW6jyx6aW5kZXjotorlpKfmmL7npLrlnKjkuIrpnaJcclxuICAgICAgICAgICAgICAgIGNhcmQueCA9IHggKyBjYXJkLndpZHRoICogMC40ICogaTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0uYmluZCh0aGlzKSwgdGltZW91dCk7XHJcbiAgICAgICAgXHJcbiAgICAgICBcclxuICAgIH0sXHJcblxyXG4gIFxyXG4gICAgcHVzaENhcmQoZGF0YSl7XHJcbiAgICBpZiAoZGF0YSkge1xyXG4gICAgICAgICAgICBkYXRhLnNvcnQoZnVuY3Rpb24gKGEsIGIpIHtcclxuICAgICAgICAgICAgICAgIGlmIChhLmhhc093blByb3BlcnR5KCd2YWx1ZScpICYmIGIuaGFzT3duUHJvcGVydHkoJ3ZhbHVlJykpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gYi52YWx1ZSAtIGEudmFsdWU7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoYS5oYXNPd25Qcm9wZXJ0eSgna2luZycpICYmICFiLmhhc093blByb3BlcnR5KCdraW5nJykpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gLTE7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoIWEuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSAmJiBiLmhhc093blByb3BlcnR5KCdraW5nJykpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gMTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGlmIChhLmhhc093blByb3BlcnR5KCdraW5nJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgna2luZycpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGIua2luZyAtIGEua2luZztcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAvL+WIm+W7umNhcmTpooTliLbkvZNcclxuICAgICAgdGhpcy5jYXJkc19ub2RzID0gW11cclxuICAgICAgZm9yKHZhciBpPTA7aTwxNztpKyspe1xyXG4gICAgICAgIFxyXG4gICAgICAgIHZhciBjYXJkID0gY2MuaW5zdGFudGlhdGUodGhpcy5jYXJkX3ByZWZhYilcclxuICAgICAgICBjYXJkLnNjYWxlPTAuOFxyXG4gICAgICAgIGNhcmQucGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudFxyXG4gICAgICAgIC8vY2FyZC54ID0gY2FyZC53aWR0aCAqIDAuNCAqICgxNyAtIDEpICogKC0wLjUpICsgY2FyZC53aWR0aCAqIDAuNCAqIDA7XHJcbiAgICAgICAgY2FyZC54ID0gY2FyZC53aWR0aCAqIDAuNCAqICgtMC41KSAqICgtMTYpICsgY2FyZC53aWR0aCAqIDAuNCAqIDA7XHJcbiAgICAgICAgLy/ov5nph4zlrp7njrDkuLrvvIzmr4/lj5HkuIDlvKDniYzvvIzmlL7lnKjlt7Lnu4/lj5HnmoTniYzmnIDlkI7vvIznhLblkI7mlbTkvZPnp7vliqhcclxuICAgICAgICBjYXJkLnkgPSAtMjUwXHJcbiAgICAgICAgY2FyZC5hY3RpdmUgPSBmYWxzZVxyXG5cclxuICAgICAgICBjYXJkLmdldENvbXBvbmVudChcImNhcmRcIikuc2hvd0NhcmRzKGRhdGFbaV0sbXlnbG9iYWwucGxheWVyRGF0YS5hY2NvdW50SUQpXHJcbiAgICAgICAgLy/lrZjlgqjniYznmoTkv6Hmga8s55So5LqO5ZCO6Z2i5Y+R54mM5pWI5p6cXHJcbiAgICAgICAgdGhpcy5jYXJkc19ub2RzLnB1c2goY2FyZClcclxuICAgICAgICB0aGlzLmNhcmRfd2lkdGggPSBjYXJkLndpZHRoXHJcbiAgICAgIH1cclxuICAgICAgXHJcbiAgICAgIC8v5Yib5bu6M+W8oOW6leeJjFxyXG4gICAgICB0aGlzLmJvdHRvbV9jYXJkID0gW11cclxuICAgICAgZm9yKHZhciBpPTA7aTwzO2krKyl7XHJcbiAgICAgICAgdmFyIGRpX2NhcmQgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmNhcmRfcHJlZmFiKVxyXG4gICAgICAgIGRpX2NhcmQuc2NhbGU9MC40XHJcbiAgICAgICAgZGlfY2FyZC5wb3NpdGlvbiA9IHRoaXMuYm90dG9tX2NhcmRfcG9zX25vZGUucG9zaXRpb24gXHJcbiAgICAgICAgLy/kuInlvKDniYzvvIzkuK3pl7TlnZDmoIflsLHmmK9ib3R0b21fY2FyZF9wb3Nfbm9kZeiKgueCueWdkOagh++8jFxyXG4gICAgICAgIC8vMCzlkowy5Lik5byg54mM5bem5Y+z56e75Yqod2luZHRoKjAuNFxyXG4gICAgICAgIGlmKGk9PTApe1xyXG4gICAgICAgICAgICBcclxuICAgICAgICAgICAgZGlfY2FyZC54ID0gZGlfY2FyZC54IC0gZGlfY2FyZC53aWR0aCowLjRcclxuICAgICAgICB9ZWxzZSBpZihpPT0yKXtcclxuICAgICAgICAgICAgZGlfY2FyZC54ID0gZGlfY2FyZC54ICsgZGlfY2FyZC53aWR0aCowLjRcclxuICAgICAgICB9XHJcbiAgICAgICAgXHJcblxyXG4gICAgICAgIC8vZGlfY2FyZC54ID0gZGlfY2FyZC53aWR0aC1pKmRpX2NhcmQud2lkdGgtMjBcclxuICAgICAgICAvL2RpX2NhcmQueT02MFxyXG4gICAgICAgIGRpX2NhcmQucGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudFxyXG4gICAgICAgIC8v5a2Y5YKo5Zyo5a655Zmo6YeMXHJcbiAgICAgICAgdGhpcy5ib3R0b21fY2FyZC5wdXNoKGRpX2NhcmQpXHJcbiAgICAgIH1cclxuXHJcbiAgICB9LFxyXG5cclxuICAgIC8v57uZ546p5a625Y+R6YCB5LiJ5byg5bqV54mM5ZCO77yM6L+HMXMs5oqK54mM6K6+572u5YiweT0tMjUw5L2N572u5pWI5p6cXHJcbiAgICBzY2hlZHVsZVB1c2hUaHJlZUNhcmQoKXtcclxuICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMuY2FyZHNfbm9kcy5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgdmFyIGNhcmQgPSB0aGlzLmNhcmRzX25vZHNbaV1cclxuICAgICAgICAgICAgaWYoY2FyZC55PT0tMjMwKXtcclxuICAgICAgICAgICAgICAgIGNhcmQueSA9IC0yNTBcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICAvL+e7meWcsOS4u+WPkeS4ieW8oOaOku+8jOW5tuaYvuekuuWcqOWOn+acieeJjOeahOWQjumdolxyXG4gICAgcHVzaFRocmVlQ2FyZCgpe1xyXG4gICAgICAgIC8v5q+P5byg54mM55qE5YW25a6e5L2N572uIFxyXG4gICAgICAgIHZhciBsYXN0X2NhcmRfeCA9ICB0aGlzLmNhcmRzX25vZHNbdGhpcy5jYXJkc19ub2RzLmxlbmd0aC0xXS54XHJcbiAgICAgICAgZm9yKHZhciBpPTA7aTx0aGlzLmJvdHRvbV9jYXJkX2RhdGEubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgIHZhciBjYXJkID0gY2MuaW5zdGFudGlhdGUodGhpcy5jYXJkX3ByZWZhYilcclxuICAgICAgICAgICAgY2FyZC5zY2FsZT0wLjhcclxuICAgICAgICAgICAgY2FyZC5wYXJlbnQgPSB0aGlzLm5vZGUucGFyZW50XHJcbiAgICAgICAgICBcclxuICAgICAgICAgICAgY2FyZC54ID0gbGFzdF9jYXJkX3ggKyAoKGkrMSkqdGhpcy5jYXJkX3dpZHRoICogMC40KVxyXG4gICAgICAgICAgICBjYXJkLnkgPSAtMjMwICAvL+WFiOaKiuW6leebmOaUvuWcqC0yMzDvvIzlnKjorr7nva7kuKrlrprml7blmajkuIvnp7vliLAtMjUw55qE5L2N572uXHJcbiAgICAgICAgICAgXHJcbiAgICAgICAgICAgIC8vY29uc29sZS5sb2coXCJwdXNoVGhyZWVDYXJkIHg6XCIrY2FyZC54KVxyXG4gICAgICAgICAgICBjYXJkLmdldENvbXBvbmVudChcImNhcmRcIikuc2hvd0NhcmRzKHRoaXMuYm90dG9tX2NhcmRfZGF0YVtpXSxteWdsb2JhbC5wbGF5ZXJEYXRhLmFjY291bnRJRClcclxuICAgICAgICAgICAgY2FyZC5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuY2FyZHNfbm9kcy5wdXNoKGNhcmQpXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnNvcnRDYXJkKClcclxuICAgICAgICAvL+iuvue9ruS4gOS4quWumuaXtuWZqO+8jOWcqDJz5ZCO77yM5L+u5pS5eeWdkOagh+S4ui0yNTBcclxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLnNjaGVkdWxlUHVzaFRocmVlQ2FyZC5iaW5kKHRoaXMpLDIpXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBkZXN0b3J5Q2FyZChhY2NvdW50aWQsY2hvb3NlX2NhcmQpe1xyXG4gICAgICAgIGlmKGNob29zZV9jYXJkLmxlbmd0aD09MCl7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLyrlh7rniYzpgLvovpFcclxuICAgICAgICAgIDEuIOWwhumAieS4reeahOeJjCDku47niLboioLngrnkuK3np7vpmaRcclxuICAgICAgICAgIDIuIOS7jnRoaXMuY2FyZHNfbm9kcyDmlbDnu4TkuK3vvIzliKDpmaQg6YCJ5Lit55qE54mMIFxyXG4gICAgICAgICAgMy4g5bCGIOKAnOmAieS4reeahOeJjOKAnSDmt7vliqDliLDlh7rniYzljLrln59cclxuICAgICAgICAgICAgICAzLjEg5riF56m65Ye654mM5Yy65Z+fXHJcbiAgICAgICAgICAgICAgMy4yIOa3u+WKoOWtkOiKgueCuVxyXG4gICAgICAgICAgICAgIDMuMyDorr7nva5zY2FsZVxyXG4gICAgICAgICAgICAgIDMuNCDorr7nva5wb3NpdGlvblxyXG4gICAgICAgICAgNC4gIOmHjeaWsOiuvue9ruaJi+S4reeahOeJjOeahOS9jee9riAgdGhpcy51cGRhdGVDYXJkcygpO1xyXG4gICAgICAgICovXHJcbiAgICAgICAgLy8xLzLmraXpqqTliKDpmaToh6rlt7HmiYvkuIrnmoRjYXJk6IqC54K5IFxyXG4gICAgICAgIHZhciBkZXN0cm95X2NhcmQgPSBbXVxyXG4gICAgICAgIGZvcih2YXIgaT0wO2k8Y2hvb3NlX2NhcmQubGVuZ3RoO2krKyl7XHJcbiAgICAgICAgICAgIGZvcih2YXIgaj0wO2o8dGhpcy5jYXJkc19ub2RzLmxlbmd0aDtqKyspe1xyXG4gICAgICAgICAgICAgICAgdmFyIGNhcmRfaWQgPSB0aGlzLmNhcmRzX25vZHNbal0uZ2V0Q29tcG9uZW50KFwiY2FyZFwiKS5jYXJkX2lkXHJcbiAgICAgICAgICAgICAgICBpZihjYXJkX2lkPT1jaG9vc2VfY2FyZFtpXS5jYXJkaWQpe1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiZGVzdHJveSBjYXJkIGlkOlwiK2NhcmRfaWQpXHJcbiAgICAgICAgICAgICAgICAgICAgLy90aGlzLmNhcmRzX25vZHNbal0uZGVzdHJveSgpXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jYXJkc19ub2RzW2pdLnJlbW92ZUZyb21QYXJlbnQodHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgZGVzdHJveV9jYXJkLnB1c2godGhpcy5jYXJkc19ub2RzW2pdKVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY2FyZHNfbm9kcy5zcGxpY2UoaiwxKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmFwcGVuZENhcmRzVG9PdXRab25lKGFjY291bnRpZCxkZXN0cm95X2NhcmQpXHJcbiAgICAgICAgdGhpcy51cGRhdGVDYXJkcygpXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICAvL+a4hemZpOaYvuekuuWHuueJjOiKgueCueWFqOmDqOWtkOiKgueCuSjlsLHmmK/miorlh7rniYznmoTmuIXnqbopXHJcbiAgICBjbGVhck91dFpvbmUoYWNjb3VudGlkKXtcclxuICAgICAgICB2YXIgZ2FtZVNjZW5lX3NjcmlwdCA9IHRoaXMubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KFwiZ2FtZVNjZW5lXCIpXHJcbiAgICAgICAgdmFyIG91dENhcmRfbm9kZSA9IGdhbWVTY2VuZV9zY3JpcHQuZ2V0VXNlck91dENhcmRQb3NCeUFjY291bnQoYWNjb3VudGlkKVxyXG4gICAgICAgIHZhciBjaGlsZHJlbiA9IG91dENhcmRfbm9kZS5jaGlsZHJlbjtcclxuICAgICAgICBmb3IodmFyIGk9MDtpPGNoaWxkcmVuLmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICB2YXIgY2FyZCA9IGNoaWxkcmVuW2ldOyBcclxuICAgICAgICAgICAgY2FyZC5kZXN0cm95KClcclxuICAgICAgICB9XHJcbiAgICAgICAgb3V0Q2FyZF9ub2RlLnJlbW92ZUFsbENoaWxkcmVuKHRydWUpO1xyXG4gICAgfSxcclxuICAgIC8v5a+55Ye655qE54mM5YGa5o6S5bqPXHJcbiAgICBwdXNoQ2FyZFNvcnQoY2FyZHMpe1xyXG4gICAgICAgIGlmKGNhcmRzLmxlbmd0aD09MSl7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICBjYXJkcy5zb3J0KGZ1bmN0aW9uKHgseSl7XHJcbiAgICAgICAgICAgIHZhciBhID0geC5nZXRDb21wb25lbnQoXCJjYXJkXCIpLmNhcmRfZGF0YTtcclxuICAgICAgICAgICAgdmFyIGIgPSB5LmdldENvbXBvbmVudChcImNhcmRcIikuY2FyZF9kYXRhO1xyXG5cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ3ZhbHVlJykgJiYgYi5oYXNPd25Qcm9wZXJ0eSgndmFsdWUnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIGIudmFsdWUgLSBhLnZhbHVlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChhLmhhc093blByb3BlcnR5KCdraW5nJykgJiYgIWIuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIC0xO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmICghYS5oYXNPd25Qcm9wZXJ0eSgna2luZycpICYmIGIuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIDE7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKGEuaGFzT3duUHJvcGVydHkoJ2tpbmcnKSAmJiBiLmhhc093blByb3BlcnR5KCdraW5nJykpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBiLmtpbmcgLSBhLmtpbmc7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KVxyXG4gICAgfSxcclxuXHJcbiAgICBhcHBlbmRPdGhlckNhcmRzVG9PdXRab25lKG91dENhcmRfbm9kZSxjYXJkcyx5b2Zmc2V0KXtcclxuICAgICAgIG91dENhcmRfbm9kZS5yZW1vdmVBbGxDaGlsZHJlbih0cnVlKTtcclxuXHJcbiAgICAgICAvL2NvbnNvbGUubG9nKFwiYXBwZW5kT3RoZXJDYXJkc1RvT3V0Wm9uZSBsZW5ndGhcIitjYXJkcy5sZW5ndGgpXHJcbiAgICAgICAvL+a3u+WKoOaWsOeahOWtkOiKgueCuVxyXG4gICAgICAgZm9yKHZhciBpPTA7aTxjYXJkcy5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICB2YXIgY2FyZCA9IGNhcmRzW2ldOyBcclxuICAgICAgICAgICBvdXRDYXJkX25vZGUuYWRkQ2hpbGQoY2FyZCwxMDAraSkgLy/nrKzkuozkuKrlj4LmlbDmmK96b3JkZXIs5L+d6K+B54mM5LiN6IO96KKr6YGu5L2PXHJcbiAgICAgICB9XHJcblxyXG4gICAgICAgLy/lr7nlh7rniYzov5vooYzmjpLluo9cclxuICAgICAgIC8v6K6+572u5Ye654mM6IqC54K555qE5Z2Q5qCHXHJcbiAgICAgICB2YXIgelBvaW50ID0gY2FyZHMubGVuZ3RoIC8gMjtcclxuICAgICAgIC8vY29uc29sZS5sb2coXCJhcHBlbmRPdGhlckNhcmRzVG9PdXRab25lIHplcm9Qb2ludDpcIit6UG9pbnQpXHJcbiAgICAgICBmb3IodmFyIGk9MDtpPGNhcmRzLmxlbmd0aDtpKyspe1xyXG4gICAgICAgIHZhciBjYXJkTm9kZSA9IG91dENhcmRfbm9kZS5nZXRDaGlsZHJlbigpW2ldXHJcbiAgICAgICAgdmFyIHggPSAoaSAtIHpQb2ludCkgKiAzMDtcclxuICAgICAgICB2YXIgeSA9IGNhcmROb2RlLnkreW9mZnNldDsgLy/lm6DkuLrmr4/kuKroioLngrnpnIDopoHnmoRZ5LiN5LiA5qC377yM5YGa5Y+C5pWw5Lyg5YWlXHJcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcIi0tLS0tY2FyZE5vZGU6IHg6XCIreCtcIiB5OlwiK3kpXHJcbiAgICAgICAgY2FyZE5vZGUuc2V0U2NhbGUoMC41LCAwLjUpOyAgICAgICAgICAgICAgICAgICBcclxuICAgICAgICBjYXJkTm9kZS5zZXRQb3NpdGlvbih4LHkpOyAgICAgICAgICAgICAgICAgICAgIFxyXG5cclxuICAgICAgIH1cclxuICAgIH0sXHJcbiAgICAvL+WwhiDigJzpgInkuK3nmoTniYzigJ0g5re75Yqg5Yiw5Ye654mM5Yy65Z+fXHJcbiAgICAvL2Rlc3Ryb3lfY2FyZOaYr+eOqeWutuacrOasoeWHuueahOeJjFxyXG4gICAgYXBwZW5kQ2FyZHNUb091dFpvbmUoYWNjb3VudGlkLGRlc3Ryb3lfY2FyZCl7XHJcbiAgICAgICAgaWYoZGVzdHJveV9jYXJkLmxlbmd0aD09MCl7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICAvL+WFiOe7meacrOasoeWHuueahOeJjOWBmuS4gOS4quaOkuW6j1xyXG4gICAgICAgdGhpcy5wdXNoQ2FyZFNvcnQoZGVzdHJveV9jYXJkKVxyXG4gICAgICAgLy9jb25zb2xlLmxvZyhcImFwcGVuZENhcmRzVG9PdXRab25lXCIpXHJcbiAgICAgICB2YXIgZ2FtZVNjZW5lX3NjcmlwdCA9IHRoaXMubm9kZS5wYXJlbnQuZ2V0Q29tcG9uZW50KFwiZ2FtZVNjZW5lXCIpXHJcbiAgICAgICAvL+iOt+WPluWHuueJjOWMuuWfn+iKgueCuVxyXG4gICAgICAgdmFyIG91dENhcmRfbm9kZSA9IGdhbWVTY2VuZV9zY3JpcHQuZ2V0VXNlck91dENhcmRQb3NCeUFjY291bnQoYWNjb3VudGlkKVxyXG4gICAgICAgdGhpcy5hcHBlbmRPdGhlckNhcmRzVG9PdXRab25lKG91dENhcmRfbm9kZSxkZXN0cm95X2NhcmQsMzYwKVxyXG4gICAgICAgLy9zY29uc29sZS5sb2coXCJPdXRab25lOlwiK291dENhcmRfbm9kZS5uYW1lKVxyXG5cclxuICAgIH0sXHJcblxyXG4gICAgLy/ph43mlrDmjpLluo/miYvkuIrnmoTniYws5bm256e75YqoXHJcbiAgICB1cGRhdGVDYXJkcygpe1xyXG4gICAgXHJcbiAgICAgICAgdmFyIHplcm9Qb2ludCA9IHRoaXMuY2FyZHNfbm9kcy5sZW5ndGggLyAyO1xyXG4gICAgICAgIC8vdmFyIGxhc3RfY2FyZF94ID0gdGhpcy5jYXJkc19ub2RzW3RoaXMuY2FyZHNfbm9kcy5sZW5ndGgtMV0ueFxyXG4gICAgICAgIGZvcih2YXIgaT0wO2k8dGhpcy5jYXJkc19ub2RzLmxlbmd0aDtpKyspe1xyXG4gICAgICAgICAgICB2YXIgY2FyZE5vZGUgPSB0aGlzLmNhcmRzX25vZHNbaV1cclxuICAgICAgICAgICAgdmFyIHggPSAoaSAtIHplcm9Qb2ludCkqKHRoaXMuY2FyZF93aWR0aCAqIDAuNCk7XHJcbiAgICAgICAgICAgIGNhcmROb2RlLnNldFBvc2l0aW9uKHgsIC0yNTApOyAgXHJcbiAgICAgICAgfVxyXG5cclxuICAgIH0sXHJcbiAgICBcclxuICAgIHBsYXlQdXNoQ2FyZFNvdW5kKGNhcmRfbmFtZSl7XHJcbiAgICAgICAgY29uc29sZS5sb2coXCJwbGF5UHVzaENhcmRTb3VuZDpcIitjYXJkX25hbWUpXHJcbiAgICAgICAgXHJcbiAgICAgICAgaWYoY2FyZF9uYW1lPT1cIlwiKXtcclxuICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBzd2l0Y2goY2FyZF9uYW1lKXtcclxuICAgICAgICAgICAgY2FzZSBDYXJkc1ZhbHVlLm9uZS5uYW1lOlxyXG4gICAgICAgICAgICAgICAgYnJlYWtcclxuICAgICAgICAgICAgY2FzZSBDYXJkc1ZhbHVlLmRvdWJsZS5uYW1lOlxyXG4gICAgICAgICAgICAgICAgICAgIGlmKGlzb3Blbl9zb3VuZCl7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC9kdWl6aS5tcDNcIikpIFxyXG4gICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBicmVhayAgXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9LFxyXG4gICAgb25CdXR0b25DbGljayhldmVudCxjdXN0b21EYXRhKXtcclxuICAgICAgICBzd2l0Y2goY3VzdG9tRGF0YSl7XHJcbiAgICAgICAgICAgIGNhc2UgXCJidG5fcWlhbmR6XCI6XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImJ0bl9xaWFuZHpcIilcclxuICAgICAgICAgICAgICAgIG15Z2xvYmFsLnNvY2tldC5yZXF1ZXN0Um9iU3RhdGUocWlhbl9zdGF0ZS5xaWFuKVxyXG4gICAgICAgICAgICAgICAgdGhpcy5yb2JVSS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICAgICAgaWYoaXNvcGVuX3NvdW5kKXtcclxuICAgICAgICAgICAgICAgICAgICBjYy5hdWRpb0VuZ2luZS5wbGF5KGNjLnVybC5yYXcoXCJyZXNvdXJjZXMvc291bmQvd29tYW5famlhb19kaV96aHUub2dnXCIpKSBcclxuICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICBjYXNlIFwiYnRuX2J1cWlhbmR6XCI6XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcImJ0bl9idXFpYW5kelwiKVxyXG4gICAgICAgICAgICAgICAgbXlnbG9iYWwuc29ja2V0LnJlcXVlc3RSb2JTdGF0ZShxaWFuX3N0YXRlLmJ1cWlhbmcpXHJcbiAgICAgICAgICAgICAgICB0aGlzLnJvYlVJLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICBpZihpc29wZW5fc291bmQpe1xyXG4gICAgICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnBsYXkoY2MudXJsLnJhdyhcInJlc291cmNlcy9zb3VuZC93b21hbl9idV9qaWFvLm9nZ1wiKSkgXHJcbiAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgIGJyZWFrICAgIFxyXG4gICAgICAgICAgICAgY2FzZSBcIm5vcHVzaGNhcmRcIjogIC8v5LiN5Ye654mMXHJcbiAgICAgICAgICAgICAgICAgbXlnbG9iYWwuc29ja2V0LnJlcXVlc3RfYnVjaHVfY2FyZChbXSxudWxsKVxyXG4gICAgICAgICAgICAgICAgIHRoaXMucGxheWluZ1VJX25vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgICAgICAgY2FzZSBcInB1c2hjYXJkXCI6ICAgLy/lh7rniYxcclxuICAgICAgICAgICAgICAgICAvL+WFiOiOt+WPluacrOasoeWHuueJjOaVsOaNrlxyXG4gICAgICAgICAgICAgICAgIGlmKHRoaXMuY2hvb3NlX2NhcmRfZGF0YS5sZW5ndGg9PTApe1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMudGlwc0xhYmVsLnN0cmluZz1cIuivt+mAieaLqeeJjCFcIlxyXG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50aXBzTGFiZWwuc3RyaW5nPVwiXCJcclxuICAgICAgICAgICAgICAgICAgICB9LmJpbmQodGhpcyksIDIwMDApO1xyXG4gICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICBteWdsb2JhbC5zb2NrZXQucmVxdWVzdF9jaHVfY2FyZCh0aGlzLmNob29zZV9jYXJkX2RhdGEsZnVuY3Rpb24oZXJyLGRhdGEpe1xyXG4gICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgICAgaWYoZXJyKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJyZXF1ZXN0X2NodV9jYXJkOlwiK2VycilcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJyZXF1ZXN0X2NodV9jYXJkXCIrSlNPTi5zdHJpbmdpZnkoZGF0YSkpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHRoaXMudGlwc0xhYmVsLnN0cmluZz09XCJcIil7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRpcHNMYWJlbC5zdHJpbmcgPSBkYXRhLm1zZ1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudGlwc0xhYmVsLnN0cmluZz1cIlwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LmJpbmQodGhpcyksIDIwMDApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvL+WHuueJjOWksei0pe+8jOaKiumAieaLqeeahOeJjOW9kuS9jVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBmb3IodmFyIGk9MDtpPHRoaXMuY2FyZHNfbm9kcy5sZW5ndGg7aSsrKXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYXJkID0gdGhpcy5jYXJkc19ub2RzW2ldXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXJkLmVtaXQoXCJyZXNldF9jYXJkX2ZsYWdcIilcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmNob29zZV9jYXJkX2RhdGEgPSBbXVxyXG4gICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcclxuICAgICAgICAgICAgICAgICAgICAgICAgIC8v5Ye654mM5oiQ5YqfXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInJlc3BfY2h1X2NhcmQgZGF0YTpcIitKU09OLnN0cmluZ2lmeShkYXRhKSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGxheWluZ1VJX25vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgICAgICAgICAgICAgIC8v5pKt5pS+5Ye654mM55qE5aOw6Z+zXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAvL3Jlc3BfY2h1X2NhcmQgZGF0YTp7XCJhY2NvdW50XCI6XCIyNTE5OTAxXCIsXCJtc2dcIjpcInN1Y2Vzc1wiLFwiY2FyZHZhbHVlXCI6e1wibmFtZVwiOlwiRG91YmxlXCIsXCJ2YWx1ZVwiOjF9fVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgLy97XCJ0eXBlXCI6XCJvdGhlcl9jaHVjYXJkX25vdGlmeVwiLFwicmVzdWx0XCI6MCxcImRhdGFcIjp7XCJhY2NvdW50aWRcIjpcIjI1MTk5MDFcIixcImNhcmRzXCI6W3tcImNhcmRpZFwiOjI0LFwiY2FyZF9kYXRhXCI6e1wiaW5kZXhcIjoyNCxcInZhbHVlXCI6NixcInNoYXBlXCI6MX19LHtcImNhcmRpZFwiOjI2LFwiY2FyZF9kYXRhXCI6e1wiaW5kZXhcIjoyNixcInZhbHVlXCI6NixcInNoYXBlXCI6M319XX0sXCJjYWxsQmFja0luZGV4XCI6MH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGxheVB1c2hDYXJkU291bmQoZGF0YS5jYXJkdmFsdWUubmFtZSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZGVzdG9yeUNhcmQoZGF0YS5hY2NvdW50LHRoaXMuY2hvb3NlX2NhcmRfZGF0YSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY2hvb3NlX2NhcmRfZGF0YSA9IFtdXHJcbiAgICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpKVxyXG4gICAgICAgICAgICAgICAgIC8vdGhpcy5wbGF5aW5nVUlfbm9kZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgICAgICBjYXNlIFwidGlwY2FyZFwiOlxyXG4gICAgICAgICAgICAgICAgIGJyZWFrICAgICAgICAgICAgXHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVha1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcblxyXG59KTtcclxuIl19
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/data/player.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ec2a0fYPv1ASr8YTOKp3Np/', 'player');
// scripts/data/player.js

"use strict";

exports.__esModule = true;
exports["default"] = void 0;
var getRandomStr = function getRandomStr(count) {
  var str = '';
  for (var i = 0; i < count; i++) {
    str += Math.floor(Math.random() * 10);
  }
  return str;
};
var playerData = function playerData() {
  var that = {};

  //that.uniqueID = "200000";
  //that.uniqueID = "1328014"
  that.uniqueID = 1 + getRandomStr(6);
  that.accountID = "2" + getRandomStr(6);
  that.nickName = "tiny" + getRandomStr(3);
  var str = "avatar_" + (Math.floor(Math.random() * 3) + 1);
  that.avatarUrl = str; //随机一个头像
  that.gobal_count = 0;
  that.master_accountid = 0;
  return that;
};
var _default = playerData;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZGF0YVxccGxheWVyLmpzIl0sIm5hbWVzIjpbImdldFJhbmRvbVN0ciIsImNvdW50Iiwic3RyIiwiaSIsIk1hdGgiLCJmbG9vciIsInJhbmRvbSIsInBsYXllckRhdGEiLCJ0aGF0IiwidW5pcXVlSUQiLCJhY2NvdW50SUQiLCJuaWNrTmFtZSIsImF2YXRhclVybCIsImdvYmFsX2NvdW50IiwibWFzdGVyX2FjY291bnRpZCIsIl9kZWZhdWx0IiwiZXhwb3J0cyIsIm1vZHVsZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQU1BLFlBQVksR0FBRyxTQUFmQSxZQUFZQSxDQUFhQyxLQUFLLEVBQUU7RUFDbEMsSUFBSUMsR0FBRyxHQUFHLEVBQUU7RUFDWixLQUFLLElBQUlDLENBQUMsR0FBRyxDQUFDLEVBQUdBLENBQUMsR0FBR0YsS0FBSyxFQUFHRSxDQUFDLEVBQUcsRUFBQztJQUM5QkQsR0FBRyxJQUFJRSxJQUFJLENBQUNDLEtBQUssQ0FBQ0QsSUFBSSxDQUFDRSxNQUFNLEVBQUUsR0FBRyxFQUFFLENBQUM7RUFDekM7RUFDQSxPQUFPSixHQUFHO0FBQ2QsQ0FBQztBQUVELElBQU1LLFVBQVUsR0FBRyxTQUFiQSxVQUFVQSxDQUFBLEVBQWE7RUFDekIsSUFBSUMsSUFBSSxHQUFHLENBQUMsQ0FBQzs7RUFFYjtFQUNBO0VBQ0FBLElBQUksQ0FBQ0MsUUFBUSxHQUFHLENBQUMsR0FBR1QsWUFBWSxDQUFDLENBQUMsQ0FBQztFQUNuQ1EsSUFBSSxDQUFDRSxTQUFTLEdBQUcsR0FBRyxHQUFHVixZQUFZLENBQUMsQ0FBQyxDQUFDO0VBQ3RDUSxJQUFJLENBQUNHLFFBQVEsR0FBRyxNQUFNLEdBQUdYLFlBQVksQ0FBQyxDQUFDLENBQUM7RUFDeEMsSUFBSUUsR0FBRyxHQUFHLFNBQVMsSUFBSUUsSUFBSSxDQUFDQyxLQUFLLENBQUNELElBQUksQ0FBQ0UsTUFBTSxFQUFFLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDO0VBQ3pERSxJQUFJLENBQUNJLFNBQVMsR0FBR1YsR0FBRyxFQUFHO0VBQ3ZCTSxJQUFJLENBQUNLLFdBQVcsR0FBRyxDQUFDO0VBQ3BCTCxJQUFJLENBQUNNLGdCQUFnQixHQUFDLENBQUM7RUFDdkIsT0FBT04sSUFBSTtBQUNmLENBQUM7QUFBQSxJQUFBTyxRQUFBLEdBRWNSLFVBQVU7QUFBQVMsT0FBQSxjQUFBRCxRQUFBO0FBQUFFLE1BQUEsQ0FBQUQsT0FBQSxHQUFBQSxPQUFBIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBnZXRSYW5kb21TdHIgPSBmdW5jdGlvbiAoY291bnQpIHtcclxuICAgIHZhciBzdHIgPSAnJztcclxuICAgIGZvciAodmFyIGkgPSAwIDsgaSA8IGNvdW50IDsgaSArKyl7XHJcbiAgICAgICAgc3RyICs9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDEwKTtcclxuICAgIH1cclxuICAgIHJldHVybiBzdHI7XHJcbn07XHJcblxyXG5jb25zdCBwbGF5ZXJEYXRhID0gZnVuY3Rpb24oKXtcclxuICAgIHZhciB0aGF0ID0ge31cclxuXHJcbiAgICAvL3RoYXQudW5pcXVlSUQgPSBcIjIwMDAwMFwiO1xyXG4gICAgLy90aGF0LnVuaXF1ZUlEID0gXCIxMzI4MDE0XCJcclxuICAgIHRoYXQudW5pcXVlSUQgPSAxICsgZ2V0UmFuZG9tU3RyKDYpXHJcbiAgICB0aGF0LmFjY291bnRJRCA9IFwiMlwiICsgZ2V0UmFuZG9tU3RyKDYpXHJcbiAgICB0aGF0Lm5pY2tOYW1lID0gXCJ0aW55XCIgKyBnZXRSYW5kb21TdHIoMylcclxuICAgIHZhciBzdHIgPSBcImF2YXRhcl9cIiArIChNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAzKSArIDEpXHJcbiAgICB0aGF0LmF2YXRhclVybCA9IHN0ciAgIC8v6ZqP5py65LiA5Liq5aS05YOPXHJcbiAgICB0aGF0LmdvYmFsX2NvdW50ID0gMFxyXG4gICAgdGhhdC5tYXN0ZXJfYWNjb3VudGlkPTBcclxuICAgIHJldHVybiB0aGF0O1xyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBwbGF5ZXJEYXRhXHJcbiJdfQ==
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------
