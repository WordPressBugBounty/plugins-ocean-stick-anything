(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classPrivateFieldGet(receiver, privateMap) { var descriptor = _classExtractFieldDescriptor(receiver, privateMap, "get"); return _classApplyDescriptorGet(receiver, descriptor); }

function _classApplyDescriptorGet(receiver, descriptor) { if (descriptor.get) { return descriptor.get.call(receiver); } return descriptor.value; }

function _classPrivateFieldSet(receiver, privateMap, value) { var descriptor = _classExtractFieldDescriptor(receiver, privateMap, "set"); _classApplyDescriptorSet(receiver, descriptor, value); return value; }

function _classExtractFieldDescriptor(receiver, privateMap, action) { if (!privateMap.has(receiver)) { throw new TypeError("attempted to " + action + " private field on non-instance"); } return privateMap.get(receiver); }

function _classApplyDescriptorSet(receiver, descriptor, value) { if (descriptor.set) { descriptor.set.call(receiver, value); } else { if (!descriptor.writable) { throw new TypeError("attempted to set read only private field"); } descriptor.value = value; } }

var _settings = /*#__PURE__*/new WeakMap();

var OW_Base = /*#__PURE__*/function () {
  function OW_Base() {
    _classCallCheck(this, OW_Base);

    _settings.set(this, {
      writable: true,
      value: void 0
    });

    _defineProperty(this, "elements", void 0);

    this.onInit();
    this.bindEvents();
  }

  _createClass(OW_Base, [{
    key: "getDefaultSettings",
    value: function getDefaultSettings() {
      return {};
    }
  }, {
    key: "getDefaultElements",
    value: function getDefaultElements() {
      return {};
    }
  }, {
    key: "onInit",
    value: function onInit() {
      _classPrivateFieldSet(this, _settings, this.getDefaultSettings());

      this.elements = this.getDefaultElements();
    }
  }, {
    key: "bindEvents",
    value: function bindEvents() {}
  }, {
    key: "getSettings",
    value: function getSettings() {
      var key = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;

      if (!!key) {
        return _classPrivateFieldGet(this, _settings)[key];
      }

      return _classPrivateFieldGet(this, _settings);
    }
  }, {
    key: "setSettings",
    value: function setSettings() {
      var settings = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

      if (!settings) {
        return;
      }

      _classPrivateFieldSet(this, _settings, Object.assign(_classPrivateFieldGet(this, _settings), settings));
    }
  }]);

  return OW_Base;
}();

var _default = OW_Base;
exports["default"] = _default;

},{}],2:[function(require,module,exports){
"use strict";

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

var _base = _interopRequireDefault(require("./base/base"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _get(target, property, receiver) { if (typeof Reflect !== "undefined" && Reflect.get) { _get = Reflect.get; } else { _get = function _get(target, property, receiver) { var base = _superPropBase(target, property); if (!base) return; var desc = Object.getOwnPropertyDescriptor(base, property); if (desc.get) { return desc.get.call(receiver); } return desc.value; }; } return _get(target, property, receiver || target); }

function _superPropBase(object, property) { while (!Object.prototype.hasOwnProperty.call(object, property)) { object = _getPrototypeOf(object); if (object === null) break; } return object; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

var OW_StickAnythings = /*#__PURE__*/function (_OW_Base) {
  _inherits(OW_StickAnythings, _OW_Base);

  var _super = _createSuper(OW_StickAnythings);

  function OW_StickAnythings() {
    _classCallCheck(this, OW_StickAnythings);

    return _super.apply(this, arguments);
  }

  _createClass(OW_StickAnythings, [{
    key: "getDefaultSettings",
    value: function getDefaultSettings() {
      return {
        selectors: {
          wpAdminbar: "#wpadminbar",
          topbar: "#top-bar-wrap",
          header: "#site-header"
        },
        options: oceanwpLocalize,
        topOffset: 0
      };
    }
  }, {
    key: "getDefaultElements",
    value: function getDefaultElements() {
      var selectors = this.getSettings("selectors");
      var options = this.getSettings("options");
      return {
        wpAdminbar: document.querySelector(selectors.wpAdminbar),
        topbar: document.querySelector(selectors.topbar),
        header: document.querySelector(selectors.header),
        body: document.body
      };
    }
  }, {
    key: "onInit",
    value: function onInit() {
      _get(_getPrototypeOf(OW_StickAnythings.prototype), "onInit", this).call(this);

      var options = this.getSettings("options");

      if (!!options.stickElements) {
        this.setElementTopOffset();
        this.initSticky();
      }
    }
  }, {
    key: "bindEvents",
    value: function bindEvents() {
      var _this = this;

      window.addEventListener("resize", function () {
        var options = _this.getSettings("options");

        if (!!options.stickElements) {
          _this.initSticky();
        }
      });
    }
  }, {
    key: "initSticky",
    value: function initSticky() {
      var settings = this.getSettings();
      var options = settings.options;
      var topOffset = settings.topOffset;
      var $stickyElements = this.getStickyElements(options.stickElements);
      $stickyElements.stick_in_parent({
        offset_top: topOffset
      });

      if (!!options.unStick && window.innerWidth <= options.unStick) {
        $stickyElements.trigger("sticky_kit:detach");
      }
    }
    /**
     * The elements of the saved selector list. jQuery throws on a selector it cannot
     * read, which stopped this script and left every element unstuck. Then each part
     * of the comma-separated list is tried on its own, and the valid parts still stick.
     *
     * @param {string} selector Comma-separated CSS selectors.
     * @return {jQuery} The matching elements, possibly none.
     */

  }, {
    key: "getStickyElements",
    value: function getStickyElements(selector) {
      try {
        return jQuery(selector);
      } catch (error) {
        var $elements = jQuery();
        String(selector).split(",").map(function (part) {
          return part.trim();
        }).filter(function (part) {
          return part !== "";
        }).forEach(function (part) {
          try {
            $elements = $elements.add(jQuery(part));
          } catch (partError) {// Not a valid selector: skip it.
          }
        });
        return $elements;
      }
    }
  }, {
    key: "setElementTopOffset",
    value: function setElementTopOffset() {
      this.addUserTopOffset();
      this.addWPAdminbarTopOffset();
      this.addTopbarTopOffset();
      this.addHeaderTopOffset();
    }
  }, {
    key: "addUserTopOffset",
    value: function addUserTopOffset() {
      var options = this.getSettings("options");
      var userTopOffset = Number.parseInt(options.isOffset);

      if (userTopOffset) {
        this.elements.body.setAttribute("data-offset", userTopOffset);
        this.setSettings({
          topOffset: userTopOffset
        });
      }
    }
  }, {
    key: "addWPAdminbarTopOffset",
    value: function addWPAdminbarTopOffset() {
      var currentTopOffset = this.getSettings("topOffset");

      if (!!this.elements.wpAdminbar && window.innerWidth > 600) {
        var wpAdminbarTopOffset = Number.parseInt(this.elements.wpAdminbar.offsetHeight);
        this.setSettings({
          topOffset: currentTopOffset + wpAdminbarTopOffset
        });
      }
    }
  }, {
    key: "addTopbarTopOffset",
    value: function addTopbarTopOffset() {
      var settings = this.getSettings();
      var options = settings.options;
      var currentTopOffset = settings.topOffset;

      if (options.hasStickyTopBar) {
        var topbarTopOffset = Number.parseInt(this.elements.topbar.offsetHeight);
        this.setSettings({
          topOffset: currentTopOffset + topbarTopOffset
        });
      }
    }
  }, {
    key: "addHeaderTopOffset",
    value: function addHeaderTopOffset() {
      var _this$elements$header, _this$elements$header2;

      var currentTopOffset = this.getSettings("topOffset");

      if (!((_this$elements$header = this.elements.header) !== null && _this$elements$header !== void 0 && _this$elements$header.classList.contains("vertical-header")) && (_this$elements$header2 = this.elements.header) !== null && _this$elements$header2 !== void 0 && _this$elements$header2.classList.contains("fixed-scroll")) {
        var headerTopOffset = Number.parseInt(this.elements.header.offsetHeight);
        this.setSettings({
          topOffset: currentTopOffset + headerTopOffset
        });
      }
    }
  }]);

  return OW_StickAnythings;
}(_base["default"]);

new OW_StickAnythings();

},{"./base/base":1}]},{},[2])
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm5vZGVfbW9kdWxlcy9icm93c2VyLXBhY2svX3ByZWx1ZGUuanMiLCJhc3NldHMvc3JjL2pzL2Jhc2UvYmFzZS5qcyIsImFzc2V0cy9zcmMvanMvc3RpY2stYW55dGhpbmdzLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0lDQU0sTztBQUlGLHFCQUFjO0FBQUE7O0FBQUE7QUFBQTtBQUFBO0FBQUE7O0FBQUE7O0FBQ1YsU0FBSyxNQUFMO0FBQ0EsU0FBSyxVQUFMO0FBQ0g7Ozs7V0FFRCw4QkFBcUI7QUFDakIsYUFBTyxFQUFQO0FBQ0g7OztXQUVELDhCQUFxQjtBQUNqQixhQUFPLEVBQVA7QUFDSDs7O1dBRUQsa0JBQVM7QUFDTCw2Q0FBaUIsS0FBSyxrQkFBTCxFQUFqQjs7QUFDQSxXQUFLLFFBQUwsR0FBZ0IsS0FBSyxrQkFBTCxFQUFoQjtBQUNIOzs7V0FFRCxzQkFBYSxDQUFFOzs7V0FFZix1QkFBd0I7QUFBQSxVQUFaLEdBQVksdUVBQU4sSUFBTTs7QUFDcEIsVUFBSSxDQUFDLENBQUMsR0FBTixFQUFXO0FBQ1AsZUFBTyx1Q0FBZSxHQUFmLENBQVA7QUFDSDs7QUFFRCxtQ0FBTyxJQUFQO0FBQ0g7OztXQUVELHVCQUEyQjtBQUFBLFVBQWYsUUFBZSx1RUFBSixFQUFJOztBQUN2QixVQUFJLENBQUMsUUFBTCxFQUFlO0FBQ1g7QUFDSDs7QUFFRCw2Q0FBaUIsTUFBTSxDQUFDLE1BQVAsdUJBQWMsSUFBZCxjQUE4QixRQUE5QixDQUFqQjtBQUNIOzs7Ozs7ZUFHVSxPOzs7Ozs7OztBQ3pDZjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQUVNLGlCOzs7Ozs7Ozs7Ozs7O1dBQ0YsOEJBQXFCO0FBQ2pCLGFBQU87QUFDSCxRQUFBLFNBQVMsRUFBRTtBQUNQLFVBQUEsVUFBVSxFQUFFLGFBREw7QUFFUCxVQUFBLE1BQU0sRUFBRSxlQUZEO0FBR1AsVUFBQSxNQUFNLEVBQUU7QUFIRCxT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QUFLLFdBQUwsQ0FBaUIsV0FBakIsQ0FBekI7O0FBRUEsVUFDSSwyQkFBQyxLQUFLLFFBQUwsQ0FBYyxNQUFmLGtEQUFDLHNCQUFzQixTQUF0QixDQUFnQyxRQUFoQyxDQUF5QyxpQkFBekMsQ0FBRCwrQkFDQSxLQUFLLFFBQUwsQ0FBYyxNQURkLG1EQUNBLHVCQUFzQixTQUF0QixDQUFnQyxRQUFoQyxDQUF5QyxjQUF6QyxDQUZKLEVBR0U7QUFDRSxZQUFNLGVBQWUsR0FBRyxNQUFNLENBQUMsUUFBUCxDQUFnQixLQUFLLFFBQUwsQ0FBYyxNQUFkLENBQXFCLFlBQXJDLENBQXhCO0FBRUEsYUFBSyxXQUFMLENBQWlCO0FBQ2IsVUFBQSxTQUFTLEVBQUUsZ0JBQWdCLEdBQUc7QUFEakIsU0FBakI7QUFHSDtBQUNKOzs7O0VBdEoyQixnQjs7QUF5SmhDLElBQUksaUJBQUoiLCJmaWxlIjoiZ2VuZXJhdGVkLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXNDb250ZW50IjpbIihmdW5jdGlvbigpe2Z1bmN0aW9uIHIoZSxuLHQpe2Z1bmN0aW9uIG8oaSxmKXtpZighbltpXSl7aWYoIWVbaV0pe3ZhciBjPVwiZnVuY3Rpb25cIj09dHlwZW9mIHJlcXVpcmUmJnJlcXVpcmU7aWYoIWYmJmMpcmV0dXJuIGMoaSwhMCk7aWYodSlyZXR1cm4gdShpLCEwKTt2YXIgYT1uZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiK2krXCInXCIpO3Rocm93IGEuY29kZT1cIk1PRFVMRV9OT1RfRk9VTkRcIixhfXZhciBwPW5baV09e2V4cG9ydHM6e319O2VbaV1bMF0uY2FsbChwLmV4cG9ydHMsZnVuY3Rpb24ocil7dmFyIG49ZVtpXVsxXVtyXTtyZXR1cm4gbyhufHxyKX0scCxwLmV4cG9ydHMscixlLG4sdCl9cmV0dXJuIG5baV0uZXhwb3J0c31mb3IodmFyIHU9XCJmdW5jdGlvblwiPT10eXBlb2YgcmVxdWlyZSYmcmVxdWlyZSxpPTA7aTx0Lmxlbmd0aDtpKyspbyh0W2ldKTtyZXR1cm4gb31yZXR1cm4gcn0pKCkiLCJjbGFzcyBPV19CYXNlIHtcbiAgICAjc2V0dGluZ3M7XG4gICAgZWxlbWVudHM7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5vbkluaXQoKTtcbiAgICAgICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgfVxuXG4gICAgZ2V0RGVmYXVsdFNldHRpbmdzKCkge1xuICAgICAgICByZXR1cm4ge307XG4gICAgfVxuXG4gICAgZ2V0RGVmYXVsdEVsZW1lbnRzKCkge1xuICAgICAgICByZXR1cm4ge307XG4gICAgfVxuXG4gICAgb25Jbml0KCkge1xuICAgICAgICB0aGlzLiNzZXR0aW5ncyA9IHRoaXMuZ2V0RGVmYXVsdFNldHRpbmdzKCk7XG4gICAgICAgIHRoaXMuZWxlbWVudHMgPSB0aGlzLmdldERlZmF1bHRFbGVtZW50cygpO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7fVxuXG4gICAgZ2V0U2V0dGluZ3Moa2V5ID0gbnVsbCkge1xuICAgICAgICBpZiAoISFrZXkpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLiNzZXR0aW5nc1trZXldO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRoaXMuI3NldHRpbmdzO1xuICAgIH1cblxuICAgIHNldFNldHRpbmdzKHNldHRpbmdzID0ge30pIHtcbiAgICAgICAgaWYgKCFzZXR0aW5ncykge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy4jc2V0dGluZ3MgPSBPYmplY3QuYXNzaWduKHRoaXMuI3NldHRpbmdzLCBzZXR0aW5ncyk7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBPV19CYXNlO1xuIiwiaW1wb3J0IE9XX0Jhc2UgZnJvbSBcIi4vYmFzZS9iYXNlXCI7XG5cbmNsYXNzIE9XX1N0aWNrQW55dGhpbmdzIGV4dGVuZHMgT1dfQmFzZSB7XG4gICAgZ2V0RGVmYXVsdFNldHRpbmdzKCkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgc2VsZWN0b3JzOiB7XG4gICAgICAgICAgICAgICAgd3BBZG1pbmJhcjogXCIjd3BhZG1pbmJhclwiLFxuICAgICAgICAgICAgICAgIHRvcGJhcjogXCIjdG9wLWJhci13cmFwXCIsXG4gICAgICAgICAgICAgICAgaGVhZGVyOiBcIiNzaXRlLWhlYWRlclwiLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIG9wdGlvbnM6IG9jZWFud3BMb2NhbGl6ZSxcbiAgICAgICAgICAgIHRvcE9mZnNldDogMCxcbiAgICAgICAgfTtcbiAgICB9XG5cbiAgICBnZXREZWZhdWx0RWxlbWVudHMoKSB7XG4gICAgICAgIGNvbnN0IHNlbGVjdG9ycyA9IHRoaXMuZ2V0U2V0dGluZ3MoXCJzZWxlY3RvcnNcIik7XG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSB0aGlzLmdldFNldHRpbmdzKFwib3B0aW9uc1wiKTtcblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgd3BBZG1pbmJhcjogZG9jdW1lbnQucXVlcnlTZWxlY3RvcihzZWxlY3RvcnMud3BBZG1pbmJhciksXG4gICAgICAgICAgICB0b3BiYXI6IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3Ioc2VsZWN0b3JzLnRvcGJhciksXG4gICAgICAgICAgICBoZWFkZXI6IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3Ioc2VsZWN0b3JzLmhlYWRlciksXG4gICAgICAgICAgICBib2R5OiBkb2N1bWVudC5ib2R5LFxuICAgICAgICB9O1xuICAgIH1cblxuICAgIG9uSW5pdCgpIHtcbiAgICAgICAgc3VwZXIub25Jbml0KCk7XG5cbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IHRoaXMuZ2V0U2V0dGluZ3MoXCJvcHRpb25zXCIpO1xuXG4gICAgICAgIGlmICghIW9wdGlvbnMuc3RpY2tFbGVtZW50cykge1xuICAgICAgICAgICAgdGhpcy5zZXRFbGVtZW50VG9wT2Zmc2V0KCk7XG4gICAgICAgICAgICB0aGlzLmluaXRTdGlja3koKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwicmVzaXplXCIsICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvbnMgPSB0aGlzLmdldFNldHRpbmdzKFwib3B0aW9uc1wiKTtcblxuICAgICAgICAgICAgaWYgKCEhb3B0aW9ucy5zdGlja0VsZW1lbnRzKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5pbml0U3RpY2t5KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGluaXRTdGlja3koKSB7XG4gICAgICAgIGNvbnN0IHNldHRpbmdzID0gdGhpcy5nZXRTZXR0aW5ncygpO1xuICAgICAgICBjb25zdCBvcHRpb25zID0gc2V0dGluZ3Mub3B0aW9ucztcbiAgICAgICAgY29uc3QgdG9wT2Zmc2V0ID0gc2V0dGluZ3MudG9wT2Zmc2V0O1xuICAgICAgICBjb25zdCAkc3RpY2t5RWxlbWVudHMgPSB0aGlzLmdldFN0aWNreUVsZW1lbnRzKG9wdGlvbnMuc3RpY2tFbGVtZW50cyk7XG5cbiAgICAgICAgJHN0aWNreUVsZW1lbnRzLnN0aWNrX2luX3BhcmVudCh7XG4gICAgICAgICAgICBvZmZzZXRfdG9wOiB0b3BPZmZzZXQsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmICghIW9wdGlvbnMudW5TdGljayAmJiB3aW5kb3cuaW5uZXJXaWR0aCA8PSBvcHRpb25zLnVuU3RpY2spIHtcbiAgICAgICAgICAgICRzdGlja3lFbGVtZW50cy50cmlnZ2VyKFwic3RpY2t5X2tpdDpkZXRhY2hcIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBUaGUgZWxlbWVudHMgb2YgdGhlIHNhdmVkIHNlbGVjdG9yIGxpc3QuIGpRdWVyeSB0aHJvd3Mgb24gYSBzZWxlY3RvciBpdCBjYW5ub3RcbiAgICAgKiByZWFkLCB3aGljaCBzdG9wcGVkIHRoaXMgc2NyaXB0IGFuZCBsZWZ0IGV2ZXJ5IGVsZW1lbnQgdW5zdHVjay4gVGhlbiBlYWNoIHBhcnRcbiAgICAgKiBvZiB0aGUgY29tbWEtc2VwYXJhdGVkIGxpc3QgaXMgdHJpZWQgb24gaXRzIG93biwgYW5kIHRoZSB2YWxpZCBwYXJ0cyBzdGlsbCBzdGljay5cbiAgICAgKlxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBzZWxlY3RvciBDb21tYS1zZXBhcmF0ZWQgQ1NTIHNlbGVjdG9ycy5cbiAgICAgKiBAcmV0dXJuIHtqUXVlcnl9IFRoZSBtYXRjaGluZyBlbGVtZW50cywgcG9zc2libHkgbm9uZS5cbiAgICAgKi9cbiAgICBnZXRTdGlja3lFbGVtZW50cyhzZWxlY3Rvcikge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgcmV0dXJuIGpRdWVyeShzZWxlY3Rvcik7XG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgICAgICBsZXQgJGVsZW1lbnRzID0galF1ZXJ5KCk7XG5cbiAgICAgICAgICAgIFN0cmluZyhzZWxlY3RvcilcbiAgICAgICAgICAgICAgICAuc3BsaXQoXCIsXCIpXG4gICAgICAgICAgICAgICAgLm1hcCgocGFydCkgPT4gcGFydC50cmltKCkpXG4gICAgICAgICAgICAgICAgLmZpbHRlcigocGFydCkgPT4gcGFydCAhPT0gXCJcIilcbiAgICAgICAgICAgICAgICAuZm9yRWFjaCgocGFydCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICAgICAgJGVsZW1lbnRzID0gJGVsZW1lbnRzLmFkZChqUXVlcnkocGFydCkpO1xuICAgICAgICAgICAgICAgICAgICB9IGNhdGNoIChwYXJ0RXJyb3IpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIE5vdCBhIHZhbGlkIHNlbGVjdG9yOiBza2lwIGl0LlxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHJldHVybiAkZWxlbWVudHM7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzZXRFbGVtZW50VG9wT2Zmc2V0KCkge1xuICAgICAgICB0aGlzLmFkZFVzZXJUb3BPZmZzZXQoKTtcbiAgICAgICAgdGhpcy5hZGRXUEFkbWluYmFyVG9wT2Zmc2V0KCk7XG4gICAgICAgIHRoaXMuYWRkVG9wYmFyVG9wT2Zmc2V0KCk7XG4gICAgICAgIHRoaXMuYWRkSGVhZGVyVG9wT2Zmc2V0KCk7XG4gICAgfVxuXG4gICAgYWRkVXNlclRvcE9mZnNldCgpIHtcbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IHRoaXMuZ2V0U2V0dGluZ3MoXCJvcHRpb25zXCIpO1xuICAgICAgICBjb25zdCB1c2VyVG9wT2Zmc2V0ID0gTnVtYmVyLnBhcnNlSW50KG9wdGlvbnMuaXNPZmZzZXQpO1xuXG4gICAgICAgIGlmICh1c2VyVG9wT2Zmc2V0KSB7XG4gICAgICAgICAgICB0aGlzLmVsZW1lbnRzLmJvZHkuc2V0QXR0cmlidXRlKFwiZGF0YS1vZmZzZXRcIiwgdXNlclRvcE9mZnNldCk7XG5cbiAgICAgICAgICAgIHRoaXMuc2V0U2V0dGluZ3Moe1xuICAgICAgICAgICAgICAgIHRvcE9mZnNldDogdXNlclRvcE9mZnNldCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgYWRkV1BBZG1pbmJhclRvcE9mZnNldCgpIHtcbiAgICAgICAgY29uc3QgY3VycmVudFRvcE9mZnNldCA9IHRoaXMuZ2V0U2V0dGluZ3MoXCJ0b3BPZmZzZXRcIik7XG5cbiAgICAgICAgaWYgKCEhdGhpcy5lbGVtZW50cy53cEFkbWluYmFyICYmIHdpbmRvdy5pbm5lcldpZHRoID4gNjAwKSB7XG4gICAgICAgICAgICBjb25zdCB3cEFkbWluYmFyVG9wT2Zmc2V0ID0gTnVtYmVyLnBhcnNlSW50KHRoaXMuZWxlbWVudHMud3BBZG1pbmJhci5vZmZzZXRIZWlnaHQpO1xuXG4gICAgICAgICAgICB0aGlzLnNldFNldHRpbmdzKHtcbiAgICAgICAgICAgICAgICB0b3BPZmZzZXQ6IGN1cnJlbnRUb3BPZmZzZXQgKyB3cEFkbWluYmFyVG9wT2Zmc2V0LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhZGRUb3BiYXJUb3BPZmZzZXQoKSB7XG4gICAgICAgIGNvbnN0IHNldHRpbmdzID0gdGhpcy5nZXRTZXR0aW5ncygpO1xuICAgICAgICBjb25zdCBvcHRpb25zID0gc2V0dGluZ3Mub3B0aW9ucztcbiAgICAgICAgY29uc3QgY3VycmVudFRvcE9mZnNldCA9IHNldHRpbmdzLnRvcE9mZnNldDtcblxuICAgICAgICBpZiAob3B0aW9ucy5oYXNTdGlja3lUb3BCYXIpIHtcbiAgICAgICAgICAgIGNvbnN0IHRvcGJhclRvcE9mZnNldCA9IE51bWJlci5wYXJzZUludCh0aGlzLmVsZW1lbnRzLnRvcGJhci5vZmZzZXRIZWlnaHQpO1xuXG4gICAgICAgICAgICB0aGlzLnNldFNldHRpbmdzKHtcbiAgICAgICAgICAgICAgICB0b3BPZmZzZXQ6IGN1cnJlbnRUb3BPZmZzZXQgKyB0b3BiYXJUb3BPZmZzZXQsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFkZEhlYWRlclRvcE9mZnNldCgpIHtcbiAgICAgICAgY29uc3QgY3VycmVudFRvcE9mZnNldCA9IHRoaXMuZ2V0U2V0dGluZ3MoXCJ0b3BPZmZzZXRcIik7XG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgIXRoaXMuZWxlbWVudHMuaGVhZGVyPy5jbGFzc0xpc3QuY29udGFpbnMoXCJ2ZXJ0aWNhbC1oZWFkZXJcIikgJiZcbiAgICAgICAgICAgIHRoaXMuZWxlbWVudHMuaGVhZGVyPy5jbGFzc0xpc3QuY29udGFpbnMoXCJmaXhlZC1zY3JvbGxcIilcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBjb25zdCBoZWFkZXJUb3BPZmZzZXQgPSBOdW1iZXIucGFyc2VJbnQodGhpcy5lbGVtZW50cy5oZWFkZXIub2Zmc2V0SGVpZ2h0KTtcblxuICAgICAgICAgICAgdGhpcy5zZXRTZXR0aW5ncyh7XG4gICAgICAgICAgICAgICAgdG9wT2Zmc2V0OiBjdXJyZW50VG9wT2Zmc2V0ICsgaGVhZGVyVG9wT2Zmc2V0LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbm5ldyBPV19TdGlja0FueXRoaW5ncygpO1xuIl19
