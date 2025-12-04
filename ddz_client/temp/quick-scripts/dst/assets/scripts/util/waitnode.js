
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