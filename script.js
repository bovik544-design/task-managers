function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import { useState, useEffect } from 'react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function App() {
  var $ = _c(72);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  var _useState = useState(t0),
    _useState2 = _slicedToArray(_useState, 2),
    tasks = _useState2[0],
    setTasks = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    inputValue = _useState4[0],
    setInputValue = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    darkMode = _useState6[0],
    setDarkMode = _useState6[1];
  var t1;
  var t2;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = function t1() {
      var saved = localStorage.getItem("tasks");
      if (saved) {
        setTasks(JSON.parse(saved));
      }
    };
    t2 = [];
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  useEffect(t1, t2);
  var t3;
  var t4;
  if ($[3] !== tasks) {
    t3 = function t3() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    };
    t4 = [tasks];
    $[3] = tasks;
    $[4] = t3;
    $[5] = t4;
  } else {
    t3 = $[4];
    t4 = $[5];
  }
  useEffect(t3, t4);
  var t5;
  if ($[6] !== inputValue || $[7] !== tasks) {
    t5 = function t5() {
      if (inputValue.trim()) {
        setTasks([].concat(_toConsumableArray(tasks), [{
          id: Date.now(),
          text: inputValue,
          completed: false
        }]));
        setInputValue("");
      }
    };
    $[6] = inputValue;
    $[7] = tasks;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  var addTask = t5;
  var t6;
  if ($[9] !== tasks) {
    t6 = function t6(id) {
      setTasks(tasks.map(function (task) {
        return task.id === id ? _objectSpread(_objectSpread({}, task), {}, {
          completed: !task.completed
        }) : task;
      }));
    };
    $[9] = tasks;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  var toggleTask = t6;
  var t7;
  if ($[11] !== tasks) {
    t7 = function t7(id_0) {
      setTasks(tasks.filter(function (task_0) {
        return task_0.id !== id_0;
      }));
    };
    $[11] = tasks;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  var deleteTask = t7;
  var t8;
  if ($[13] !== tasks) {
    t8 = function t8() {
      setTasks(tasks.filter(_temp));
    };
    $[13] = tasks;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  var clearCompleted = t8;
  var t9 = darkMode ? "#1a1a2e" : "#f0f2f5";
  var t10;
  if ($[15] !== t9) {
    t10 = {
      minHeight: "100vh",
      background: t9,
      padding: "20px",
      fontFamily: "system-ui, -apple-system, sans-serif",
      transition: "all 0.3s"
    };
    $[15] = t9;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  var t11;
  var t12;
  if ($[17] === Symbol["for"]("react.memo_cache_sentinel")) {
    t11 = {
      maxWidth: "600px",
      margin: "0 auto"
    };
    t12 = {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "30px"
    };
    $[17] = t11;
    $[18] = t12;
  } else {
    t11 = $[17];
    t12 = $[18];
  }
  var t13 = darkMode ? "#eee" : "#333";
  var t14;
  if ($[19] !== t13) {
    t14 = /*#__PURE__*/_jsx("h1", {
      style: {
        color: t13,
        fontSize: "2rem"
      },
      children: "\uD83D\uDCDD My Tasks"
    });
    $[19] = t13;
    $[20] = t14;
  } else {
    t14 = $[20];
  }
  var t15;
  if ($[21] !== darkMode) {
    t15 = function t15() {
      return setDarkMode(!darkMode);
    };
    $[21] = darkMode;
    $[22] = t15;
  } else {
    t15 = $[22];
  }
  var t16 = darkMode ? "#eee" : "#333";
  var t17 = darkMode ? "#333" : "#eee";
  var t18;
  if ($[23] !== t16 || $[24] !== t17) {
    t18 = {
      background: t16,
      color: t17,
      border: "none",
      borderRadius: "30px",
      padding: "10px 20px",
      fontSize: "1.2rem",
      cursor: "pointer"
    };
    $[23] = t16;
    $[24] = t17;
    $[25] = t18;
  } else {
    t18 = $[25];
  }
  var t19 = darkMode ? "\u2600\uFE0F" : "\uD83C\uDF19";
  var t20;
  if ($[26] !== t15 || $[27] !== t18 || $[28] !== t19) {
    t20 = /*#__PURE__*/_jsx("button", {
      onClick: t15,
      style: t18,
      children: t19
    });
    $[26] = t15;
    $[27] = t18;
    $[28] = t19;
    $[29] = t20;
  } else {
    t20 = $[29];
  }
  var t21;
  if ($[30] !== t14 || $[31] !== t20) {
    t21 = /*#__PURE__*/_jsxs("div", {
      style: t12,
      children: [t14, t20]
    });
    $[30] = t14;
    $[31] = t20;
    $[32] = t21;
  } else {
    t21 = $[32];
  }
  var t22;
  if ($[33] === Symbol["for"]("react.memo_cache_sentinel")) {
    t22 = {
      display: "flex",
      gap: "10px",
      marginBottom: "30px"
    };
    $[33] = t22;
  } else {
    t22 = $[33];
  }
  var t23;
  if ($[34] === Symbol["for"]("react.memo_cache_sentinel")) {
    t23 = function t23(e) {
      return setInputValue(e.target.value);
    };
    $[34] = t23;
  } else {
    t23 = $[34];
  }
  var t24;
  if ($[35] !== addTask) {
    t24 = function t24(e_0) {
      return e_0.key === "Enter" && addTask();
    };
    $[35] = addTask;
    $[36] = t24;
  } else {
    t24 = $[36];
  }
  var t25 = darkMode ? "#2a2a3e" : "white";
  var t26 = darkMode ? "#eee" : "#333";
  var t27;
  if ($[37] !== t25 || $[38] !== t26) {
    t27 = {
      flex: 1,
      padding: "15px",
      fontSize: "1rem",
      border: "none",
      borderRadius: "12px",
      background: t25,
      color: t26,
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    };
    $[37] = t25;
    $[38] = t26;
    $[39] = t27;
  } else {
    t27 = $[39];
  }
  var t28;
  if ($[40] !== inputValue || $[41] !== t24 || $[42] !== t27) {
    t28 = /*#__PURE__*/_jsx("input", {
      type: "text",
      value: inputValue,
      onChange: t23,
      onKeyPress: t24,
      placeholder: "Write a task...",
      style: t27
    });
    $[40] = inputValue;
    $[41] = t24;
    $[42] = t27;
    $[43] = t28;
  } else {
    t28 = $[43];
  }
  var t29;
  if ($[44] === Symbol["for"]("react.memo_cache_sentinel")) {
    t29 = {
      padding: "15px 25px",
      background: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontSize: "1rem",
      fontWeight: "bold",
      cursor: "pointer"
    };
    $[44] = t29;
  } else {
    t29 = $[44];
  }
  var t30;
  if ($[45] !== addTask) {
    t30 = /*#__PURE__*/_jsx("button", {
      onClick: addTask,
      style: t29,
      children: "Add \u2795"
    });
    $[45] = addTask;
    $[46] = t30;
  } else {
    t30 = $[46];
  }
  var t31;
  if ($[47] !== t28 || $[48] !== t30) {
    t31 = /*#__PURE__*/_jsxs("div", {
      style: t22,
      children: [t28, t30]
    });
    $[47] = t28;
    $[48] = t30;
    $[49] = t31;
  } else {
    t31 = $[49];
  }
  var t32 = darkMode ? "#2a2a3e" : "white";
  var t33;
  if ($[50] !== t32) {
    t33 = {
      background: t32,
      borderRadius: "16px",
      padding: "5px 0",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    };
    $[50] = t32;
    $[51] = t33;
  } else {
    t33 = $[51];
  }
  var t34;
  if ($[52] !== darkMode || $[53] !== deleteTask || $[54] !== tasks || $[55] !== toggleTask) {
    t34 = tasks.length === 0 ? /*#__PURE__*/_jsx("p", {
      style: {
        textAlign: "center",
        color: darkMode ? "#888" : "#999",
        padding: "40px"
      },
      children: "\u2728 No tasks yet. Add one above!"
    }) : tasks.map(function (task_2) {
      return /*#__PURE__*/_jsxs("div", {
        style: {
          display: "flex",
          alignItems: "center",
          padding: "15px 20px",
          borderBottom: darkMode ? "1px solid #3a3a4e" : "1px solid #eee"
        },
        children: [/*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: task_2.completed,
          onChange: function onChange() {
            return toggleTask(task_2.id);
          },
          style: {
            width: "24px",
            height: "24px",
            marginRight: "15px",
            cursor: "pointer"
          }
        }), /*#__PURE__*/_jsx("span", {
          style: {
            flex: 1,
            textDecoration: task_2.completed ? "line-through" : "none",
            color: darkMode ? task_2.completed ? "#888" : "#eee" : task_2.completed ? "#aaa" : "#333",
            fontSize: "1.1rem"
          },
          children: task_2.text
        }), /*#__PURE__*/_jsx("button", {
          onClick: function onClick() {
            return deleteTask(task_2.id);
          },
          style: {
            background: "#ff4757",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "8px 12px",
            cursor: "pointer",
            fontSize: "0.9rem"
          },
          children: "\uD83D\uDDD1\uFE0F"
        })]
      }, task_2.id);
    });
    $[52] = darkMode;
    $[53] = deleteTask;
    $[54] = tasks;
    $[55] = toggleTask;
    $[56] = t34;
  } else {
    t34 = $[56];
  }
  var t35;
  if ($[57] !== t33 || $[58] !== t34) {
    t35 = /*#__PURE__*/_jsx("div", {
      style: t33,
      children: t34
    });
    $[57] = t33;
    $[58] = t34;
    $[59] = t35;
  } else {
    t35 = $[59];
  }
  var t36;
  if ($[60] !== clearCompleted || $[61] !== darkMode || $[62] !== tasks) {
    t36 = tasks.length > 0 && /*#__PURE__*/_jsxs("div", {
      style: {
        marginTop: "20px",
        textAlign: "center"
      },
      children: [/*#__PURE__*/_jsx("button", {
        onClick: clearCompleted,
        style: {
          background: "transparent",
          border: "none",
          color: darkMode ? "#aaa" : "#666",
          fontSize: "0.9rem",
          cursor: "pointer",
          padding: "10px"
        },
        children: "Clear completed tasks"
      }), /*#__PURE__*/_jsxs("p", {
        style: {
          color: darkMode ? "#666" : "#999",
          fontSize: "0.8rem",
          marginTop: "20px"
        },
        children: [tasks.filter(_temp2).length, " tasks left \u2022 ", tasks.filter(_temp3).length, " done"]
      })]
    });
    $[60] = clearCompleted;
    $[61] = darkMode;
    $[62] = tasks;
    $[63] = t36;
  } else {
    t36 = $[63];
  }
  var t37;
  if ($[64] !== t21 || $[65] !== t31 || $[66] !== t35 || $[67] !== t36) {
    t37 = /*#__PURE__*/_jsxs("div", {
      style: t11,
      children: [t21, t31, t35, t36]
    });
    $[64] = t21;
    $[65] = t31;
    $[66] = t35;
    $[67] = t36;
    $[68] = t37;
  } else {
    t37 = $[68];
  }
  var t38;
  if ($[69] !== t10 || $[70] !== t37) {
    t38 = /*#__PURE__*/_jsx("div", {
      style: t10,
      children: t37
    });
    $[69] = t10;
    $[70] = t37;
    $[71] = t38;
  } else {
    t38 = $[71];
  }
  return t38;
}
function _temp3(t_0) {
  return t_0.completed;
}
function _temp2(t) {
  return !t.completed;
}
function _temp(task_1) {
  return !task_1.completed;
}