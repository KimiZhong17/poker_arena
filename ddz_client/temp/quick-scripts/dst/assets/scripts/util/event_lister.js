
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