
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