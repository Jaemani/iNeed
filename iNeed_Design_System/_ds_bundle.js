/* @ds-bundle: {"format":3,"namespace":"INeedDesignSystem_a33be3","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Calendar","sourcePath":"components/domain/Calendar.jsx"},{"name":"PolicyScheduleCard","sourcePath":"components/domain/PolicyScheduleCard.jsx"},{"name":"ReminderCard","sourcePath":"components/domain/ReminderCard.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Chip","sourcePath":"components/feedback/Chip.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Skeleton","sourcePath":"components/feedback/Skeleton.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Stepper","sourcePath":"components/forms/Stepper.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"ICON_NAMES","sourcePath":"components/icon/Icon.jsx"},{"name":"Icon","sourcePath":"components/icon/Icon.jsx"},{"name":"Avatar","sourcePath":"components/layout/Avatar.jsx"},{"name":"Card","sourcePath":"components/layout/Card.jsx"},{"name":"Divider","sourcePath":"components/layout/Divider.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"f3bb6cabab95","components/buttons/IconButton.jsx":"0c80340954cb","components/domain/Calendar.jsx":"30ff3d598fac","components/domain/PolicyScheduleCard.jsx":"c1f8c4508ba4","components/domain/ReminderCard.jsx":"d01eaf4a9848","components/feedback/Badge.jsx":"f902c79dc433","components/feedback/Chip.jsx":"3e77e55a0df2","components/feedback/Modal.jsx":"44f557fb977c","components/feedback/Skeleton.jsx":"41a09aa8374e","components/feedback/Toast.jsx":"01b63ba96db3","components/feedback/Tooltip.jsx":"c8ce33ee19a4","components/forms/Checkbox.jsx":"ede9e0e0cc3c","components/forms/Input.jsx":"1f007025e936","components/forms/Radio.jsx":"4389de31a74e","components/forms/SegmentedControl.jsx":"c3cc357499b2","components/forms/Select.jsx":"722f0a179616","components/forms/Stepper.jsx":"1b57ab80b454","components/forms/Switch.jsx":"d7adc1dfeacc","components/forms/Textarea.jsx":"316da754bb64","components/icon/Icon.jsx":"4d9ebcf8524a","components/layout/Avatar.jsx":"2876eca7bfb7","components/layout/Card.jsx":"72c7cee89c89","components/layout/Divider.jsx":"1b0ea30c67a0","ui_kits/app/AppShell.jsx":"abe500cd9bd5","ui_kits/app/HomeScreen.jsx":"c2bff981c6d0","ui_kits/app/PolicyScreen.jsx":"98983eff720d","ui_kits/app/RemindersScreen.jsx":"e6fa43912bb4","ui_kits/app/SettingsScreen.jsx":"d3ff075ec933"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.INeedDesignSystem_a33be3 = window.INeedDesignSystem_a33be3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    height: 36,
    padding: "0 14px",
    font: "var(--body-sm-size)",
    radius: "var(--radius-md)",
    gap: 6
  },
  md: {
    height: 44,
    padding: "0 18px",
    font: "var(--label-size)",
    radius: "var(--radius-md)",
    gap: 8
  },
  lg: {
    height: 52,
    padding: "0 24px",
    font: "var(--body-size)",
    radius: "var(--radius-lg)",
    gap: 8
  }
};

/* One color family for buttons (sky blue). Emphasis comes from fill weight,
   not from changing hue: solid → tonal → outline → text. `danger` is the only
   semantic exception and is kept deliberately quiet (tonal, not a loud fill). */
const VARIANTS = {
  // solid brand sky, white text — the single emphasis color (main CTA)
  primary: {
    bg: "var(--color-primary-bold)",
    color: "#fff",
    border: "transparent",
    hoverBg: "var(--color-primary-bold-hover)",
    activeBg: "var(--color-primary-bold-hover)",
    shadow: true
  },
  // alias kept for compatibility — same as primary (stays in family)
  bold: {
    bg: "var(--color-primary-bold)",
    color: "#fff",
    border: "transparent",
    hoverBg: "var(--color-primary-bold-hover)",
    activeBg: "var(--color-primary-bold-hover)",
    shadow: true
  },
  // alias kept for compatibility — routed into the sky family (no pink on buttons)
  accent: {
    bg: "var(--color-primary-bold)",
    color: "#fff",
    border: "transparent",
    hoverBg: "var(--color-primary-bold-hover)",
    activeBg: "var(--color-primary-bold-hover)",
    shadow: true
  },
  // tonal sky — soft fill, sky text (secondary emphasis, same family)
  secondary: {
    bg: "var(--color-primary-soft)",
    color: "var(--color-primary-soft-text)",
    border: "transparent",
    hoverBg: "var(--color-primary-soft-hover)",
    activeBg: "var(--color-primary-soft-hover)"
  },
  // outline — white surface, sky border + sky text
  outline: {
    bg: "var(--color-surface)",
    color: "var(--color-primary-700)",
    border: "var(--color-primary-300)",
    hoverBg: "var(--color-primary-50)",
    activeBg: "var(--color-primary-100)"
  },
  // text-only sky
  ghost: {
    bg: "transparent",
    color: "var(--color-primary-soft-text)",
    border: "transparent",
    hoverBg: "var(--color-primary-soft)",
    activeBg: "var(--color-primary-soft-hover)"
  },
  // destructive — quiet tonal red, only semantic exception to the sky family
  danger: {
    bg: "var(--color-danger-soft)",
    color: "var(--color-danger-text)",
    border: "transparent",
    hoverBg: "var(--color-danger-soft)",
    activeBg: "var(--color-danger-soft)"
  }
};

/**
 * iNeed primary button. Soft, rounded, calm.
 */
function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  type = "button",
  onClick,
  children,
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const bg = disabled ? "var(--color-neutral-200)" : active ? v.activeBg : hover ? v.hoverBg : v.bg;
  const color = disabled ? "var(--color-text-tertiary)" : v.color;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      width: fullWidth ? "100%" : "auto",
      fontFamily: "var(--font-family-base)",
      fontSize: s.font,
      fontWeight: "var(--font-weight-medium)",
      letterSpacing: 0,
      lineHeight: 1,
      color,
      background: bg,
      border: `1.5px solid ${v.border === "transparent" ? "transparent" : v.border}`,
      borderRadius: s.radius,
      cursor: disabled ? "not-allowed" : "pointer",
      transition: `background var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)`,
      transform: active && !disabled ? "scale(0.98)" : "scale(1)",
      boxShadow: v.shadow && !disabled ? "var(--shadow-subtle)" : "none",
      WebkitTapHighlightColor: "transparent",
      userSelect: "none",
      ...style
    }
  }, rest), leftIcon, children, rightIcon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  primary: {
    soft: ["var(--color-primary-soft)", "var(--color-primary-soft-text)"],
    solid: ["var(--color-primary-bold)", "#fff"]
  },
  accent: {
    soft: ["var(--color-accent-soft)", "var(--color-accent-text)"],
    solid: ["var(--color-accent-500)", "#fff"]
  },
  success: {
    soft: ["var(--color-success-soft)", "var(--color-success-text)"],
    solid: ["var(--color-success)", "#fff"]
  },
  warning: {
    soft: ["var(--color-warning-soft)", "var(--color-warning-text)"],
    solid: ["var(--color-warning)", "#fff"]
  },
  danger: {
    soft: ["var(--color-danger-soft)", "var(--color-danger-text)"],
    solid: ["var(--color-danger)", "#fff"]
  },
  neutral: {
    soft: ["var(--color-surface-sunken)", "var(--color-text-secondary)"],
    solid: ["var(--color-neutral-700)", "#fff"]
  }
};

/** Compact status label. e.g. D-7, 신청 가능, 마감 임박. */
function Badge({
  children,
  tone = "primary",
  variant = "soft",
  dot = false,
  style = {},
  ...rest
}) {
  const t = TONES[tone] || TONES.primary;
  const [bg, fg] = t[variant] || t.soft;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 24,
      padding: "0 10px",
      borderRadius: "var(--radius-full)",
      background: bg,
      color: fg,
      fontFamily: "var(--font-family-base)",
      fontSize: "var(--caption-size)",
      fontWeight: "var(--font-weight-bold)",
      letterSpacing: "0.01em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "var(--radius-full)",
      background: "currentColor"
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Skeleton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Skeleton placeholder for loading states. Shape via `variant`, or set
 * explicit width/height. Gentle shimmer (respects reduced-motion via CSS).
 */
function Skeleton({
  variant = "rect",
  width,
  height,
  style = {},
  ...rest
}) {
  const base = {
    text: {
      width: width || "100%",
      height: height || 12,
      borderRadius: "var(--radius-sm)"
    },
    rect: {
      width: width || "100%",
      height: height || 80,
      borderRadius: "var(--radius-md)"
    },
    card: {
      width: width || "100%",
      height: height || 120,
      borderRadius: "var(--radius-lg)"
    },
    circle: {
      width: width || 40,
      height: height || width || 40,
      borderRadius: "var(--radius-full)"
    }
  }[variant];
  return /*#__PURE__*/React.createElement("div", _extends({
    "aria-hidden": "true",
    style: {
      ...base,
      background: "linear-gradient(90deg, var(--color-surface-sunken) 25%, var(--color-neutral-100) 37%, var(--color-surface-sunken) 63%)",
      backgroundSize: "400% 100%",
      animation: "ineedSkeleton 1.4s var(--ease-standard) infinite",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("style", null, `@keyframes ineedSkeleton{0%{background-position:100% 50%}100%{background-position:0 50%}}
        @media (prefers-reduced-motion: reduce){[aria-hidden="true"]{animation:none!important}}`));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/** Tooltip — hover/focus label. Wraps a single trigger child. */
function Tooltip({
  label,
  placement = "top",
  children,
  style = {}
}) {
  const [open, setOpen] = React.useState(false);
  const pos = {
    top: {
      bottom: "calc(100% + 8px)",
      left: "50%",
      transform: "translateX(-50%)"
    },
    bottom: {
      top: "calc(100% + 8px)",
      left: "50%",
      transform: "translateX(-50%)"
    },
    left: {
      right: "calc(100% + 8px)",
      top: "50%",
      transform: "translateY(-50%)"
    },
    right: {
      left: "calc(100% + 8px)",
      top: "50%",
      transform: "translateY(-50%)"
    }
  }[placement];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "inline-flex"
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: "absolute",
      zIndex: 50,
      ...pos,
      padding: "6px 10px",
      borderRadius: "var(--radius-sm)",
      background: "var(--color-neutral-900)",
      color: "#fff",
      fontFamily: "var(--font-family-base)",
      fontSize: "var(--caption-size)",
      fontWeight: "var(--font-weight-medium)",
      lineHeight: 1.3,
      whiteSpace: "nowrap",
      boxShadow: "var(--shadow-floating)",
      opacity: open ? 1 : 0,
      pointerEvents: "none",
      transition: "opacity var(--duration-fast) var(--ease-standard)",
      ...style
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  md: {
    height: 44,
    font: "var(--body-size)",
    pad: 14
  },
  lg: {
    height: 52,
    font: "var(--body-size)",
    pad: 16
  }
};

/**
 * Text input with optional label, helper/error text, and leading icon.
 */
function Input({
  label,
  hint,
  error,
  leftIcon = null,
  size = "md",
  disabled = false,
  id,
  value,
  onChange,
  placeholder,
  type = "text",
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const borderColor = error ? "var(--color-danger)" : focus ? "var(--color-border-focus)" : "var(--color-border-strong)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: "var(--label-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: s.height,
      padding: `0 ${s.pad}px`,
      background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
      border: `1.5px solid ${borderColor}`,
      borderRadius: "var(--radius-md)",
      boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
      transition: "border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)"
    }
  }, leftIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-text-tertiary)",
      display: "flex"
    }
  }, leftIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "inherit",
      fontSize: s.font,
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-primary)",
      minWidth: 0,
      padding: 0
    }
  }, rest))), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      color: error ? "var(--color-danger-text)" : "var(--color-text-tertiary)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Radio with label. Controlled via `checked` / `onChange`. */
function Radio({
  label,
  checked = false,
  disabled = false,
  name,
  value,
  onChange,
  id,
  style = {},
  ...rest
}) {
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "var(--font-family-base)",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(value, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 22,
      height: 22,
      flex: "none",
      borderRadius: "var(--radius-full)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--color-surface)",
      border: `1.5px solid ${checked ? "var(--color-primary-bold)" : "var(--color-border-strong)"}`,
      transition: "border-color var(--duration-fast) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: "var(--radius-full)",
      background: "var(--color-primary-bold)",
      transform: checked ? "scale(1)" : "scale(0)",
      transition: "transform var(--duration-fast) var(--ease-out)"
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-primary)"
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
/**
 * Segmented control — a row of mutually-exclusive options with a sliding
 * active pill. Reusable for income bracket, age band, calendar view (월/주/일),
 * and any short single-choice setting.
 */
function SegmentedControl({
  options = [],
  value,
  onChange,
  fullWidth = true,
  size = "md",
  style = {}
}) {
  const norm = options.map(o => typeof o === "string" ? {
    value: o,
    label: o
  } : o);
  const idx = Math.max(0, norm.findIndex(o => o.value === value));
  const h = size === "lg" ? 48 : 40;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "inline-flex",
      width: fullWidth ? "100%" : "auto",
      padding: 4,
      gap: 4,
      height: h,
      boxSizing: "border-box",
      background: "var(--color-surface-sunken)",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      top: 4,
      bottom: 4,
      left: `calc(4px + ${idx} * ((100% - 8px) / ${norm.length}))`,
      width: `calc((100% - 8px) / ${norm.length})`,
      background: "var(--color-surface)",
      borderRadius: "var(--radius-sm)",
      boxShadow: "var(--shadow-subtle)",
      transition: "left var(--duration-base) var(--ease-out)"
    }
  }), norm.map(o => {
    const active = o.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: o.value,
      type: "button",
      onClick: () => onChange && onChange(o.value),
      style: {
        position: "relative",
        zIndex: 1,
        flex: fullWidth ? 1 : "none",
        padding: fullWidth ? 0 : "0 16px",
        border: "none",
        background: "transparent",
        fontFamily: "inherit",
        fontSize: "var(--label-size)",
        fontWeight: active ? "var(--font-weight-bold)" : "var(--font-weight-medium)",
        color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)",
        cursor: "pointer",
        transition: "color var(--duration-fast) var(--ease-standard)",
        WebkitTapHighlightColor: "transparent",
        whiteSpace: "nowrap"
      }
    }, o.label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  md: {
    w: 48,
    h: 28,
    knob: 22
  },
  sm: {
    w: 40,
    h: 24,
    knob: 18
  }
};

/** On/off switch. Controlled via `checked` / `onChange`. */
function Switch({
  checked = false,
  disabled = false,
  size = "md",
  onChange,
  label,
  id,
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const fid = id || React.useId();
  const pad = (s.h - s.knob) / 2;
  const toggle = () => !disabled && onChange && onChange(!checked);
  const control = /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    "aria-labelledby": label ? fid : undefined,
    disabled: disabled,
    onClick: toggle,
    style: {
      position: "relative",
      width: s.w,
      height: s.h,
      flex: "none",
      padding: 0,
      borderRadius: "var(--radius-full)",
      border: "none",
      cursor: disabled ? "not-allowed" : "pointer",
      background: checked ? "var(--color-primary-bold)" : "var(--color-neutral-300)",
      opacity: disabled ? 0.5 : 1,
      transition: "background var(--duration-base) var(--ease-standard)",
      WebkitTapHighlightColor: "transparent"
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: pad,
      left: checked ? s.w - s.knob - pad : pad,
      width: s.knob,
      height: s.knob,
      borderRadius: "var(--radius-full)",
      background: "#fff",
      boxShadow: "var(--shadow-subtle)",
      transition: "left var(--duration-base) var(--ease-out)"
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      fontFamily: "var(--font-family-base)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, control, /*#__PURE__*/React.createElement("span", {
    id: fid,
    style: {
      fontSize: "var(--body-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-primary)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Multi-line text input. Auto-min-height, same chrome as Input. */
function Textarea({
  label,
  hint,
  error,
  rows = 4,
  disabled = false,
  id,
  value,
  onChange,
  placeholder,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const borderColor = error ? "var(--color-danger)" : focus ? "var(--color-border-focus)" : "var(--color-border-strong)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: "var(--label-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("textarea", _extends({
    id: fid,
    rows: rows,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      resize: "vertical",
      padding: "12px 14px",
      background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
      border: `1.5px solid ${borderColor}`,
      borderRadius: "var(--radius-md)",
      boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
      fontFamily: "inherit",
      fontSize: "var(--body-size)",
      fontWeight: "var(--font-weight-medium)",
      lineHeight: "var(--body-line)",
      color: "var(--color-text-primary)",
      outline: "none",
      transition: "border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)"
    }
  }, rest)), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      color: error ? "var(--color-danger-text)" : "var(--color-text-tertiary)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/icon/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Curated Lucide icon set (ISC licensed). Rounded line-caps/joins match the
   iNeed brand's soft, rounded letterforms. Stroke-based, currentColor. */
const PATHS = {
  calendar: '<rect width="18" height="18" x="3" y="4" rx="3"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M16 2v4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-up": '<path d="m18 15-6-6-6 6"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  baby: '<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  "alert-triangle": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
  "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  "more-vertical": '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>'
};
const ICON_NAMES = Object.keys(PATHS);

/**
 * Stroke icon. `name` selects from the curated Lucide set; `size` and color
 * (via `currentColor`) are inherited or overridable.
 */
function Icon({
  name,
  size = 24,
  strokeWidth = 2,
  color = "currentColor",
  style = {},
  ...rest
}) {
  const d = PATHS[name];
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: "block",
      flex: "none",
      ...style
    },
    "aria-hidden": "true",
    dangerouslySetInnerHTML: {
      __html: d || ""
    }
  }, rest));
}
Object.assign(__ds_scope, { ICON_NAMES, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icon/Icon.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    box: 36,
    icon: 18
  },
  md: {
    box: 44,
    icon: 22
  },
  lg: {
    box: 52,
    icon: 26
  }
};
const VARIANTS = {
  ghost: {
    bg: "transparent",
    color: "var(--color-text-secondary)",
    hoverBg: "var(--color-surface-sunken)",
    border: "transparent"
  },
  soft: {
    bg: "var(--color-primary-soft)",
    color: "var(--color-primary-soft-text)",
    hoverBg: "var(--color-primary-soft-hover)",
    border: "transparent"
  },
  surface: {
    bg: "var(--color-surface)",
    color: "var(--color-text-secondary)",
    hoverBg: "var(--color-surface-sunken)",
    border: "var(--color-border)"
  }
};

/**
 * Square icon-only button. Used for the top-right settings affordance,
 * calendar nav arrows, and toolbar actions.
 */
function IconButton({
  icon,
  name,
  variant = "ghost",
  size = "md",
  disabled = false,
  "aria-label": ariaLabel,
  onClick,
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.ghost;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: s.box,
      height: s.box,
      padding: 0,
      color: disabled ? "var(--color-text-tertiary)" : v.color,
      background: disabled ? "transparent" : hover ? v.hoverBg : v.bg,
      border: `1px solid ${v.border === "transparent" ? "transparent" : v.border}`,
      borderRadius: "var(--radius-md)",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "background var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)",
      transform: active && !disabled ? "scale(0.94)" : "scale(1)",
      WebkitTapHighlightColor: "transparent",
      ...style
    }
  }, rest), icon || (name ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: s.icon
  }) : null));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/domain/Calendar.jsx
try { (() => {
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const TONE_DOT = {
  primary: "var(--color-primary-500)",
  accent: "var(--color-accent-400)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  danger: "var(--color-danger)"
};
const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const todayISO = () => {
  const t = new Date();
  return iso(t.getFullYear(), t.getMonth(), t.getDate());
};

/**
 * iNeed calendar — month / week / day views with policy-schedule event markers.
 * `events` is an array of { date:"YYYY-MM-DD", title, tone, time? }.
 * Selected date fills pink (brand accent); today gets a ring.
 */
function Calendar({
  view = "month",
  year,
  month,
  value,
  events = [],
  onChangeView,
  onSelectDate,
  onNavigate,
  style = {}
}) {
  const now = new Date();
  const y = year ?? now.getFullYear();
  const m = month ?? now.getMonth();
  const today = todayISO();
  const sel = value;
  const byDate = React.useMemo(() => {
    const map = {};
    for (const e of events) (map[e.date] = map[e.date] || []).push(e);
    return map;
  }, [events]);
  const header = /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "chevron-left",
    variant: "ghost",
    size: "sm",
    "aria-label": "\uC774\uC804",
    onClick: () => onNavigate && onNavigate(-1)
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--h2-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)",
      minWidth: 132,
      textAlign: "center"
    }
  }, y, "\uB144 ", m + 1, "\uC6D4"), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "chevron-right",
    variant: "ghost",
    size: "sm",
    "aria-label": "\uB2E4\uC74C",
    onClick: () => onNavigate && onNavigate(1)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 168
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SegmentedControl, {
    options: [{
      value: "month",
      label: "월간"
    }, {
      value: "week",
      label: "주간"
    }, {
      value: "day",
      label: "일간"
    }],
    value: view,
    onChange: v => onChangeView && onChangeView(v)
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, header, view === "month" && /*#__PURE__*/React.createElement(MonthView, {
    y: y,
    m: m,
    sel: sel,
    today: today,
    byDate: byDate,
    onSelectDate: onSelectDate
  }), view === "week" && /*#__PURE__*/React.createElement(WeekView, {
    y: y,
    m: m,
    sel: sel || today,
    today: today,
    byDate: byDate,
    onSelectDate: onSelectDate
  }), view === "day" && /*#__PURE__*/React.createElement(DayView, {
    date: sel || today,
    byDate: byDate
  }));
}
function DayCell({
  dayNum,
  dateISO,
  sel,
  today,
  dow,
  events,
  onSelectDate,
  muted
}) {
  const isSel = dateISO === sel;
  const isToday = dateISO === today;
  const sunday = dow === 0,
    saturday = dow === 6;
  const textColor = muted ? "var(--color-text-tertiary)" : sunday ? "var(--color-danger)" : saturday ? "var(--color-primary-600)" : "var(--color-text-primary)";
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onSelectDate && onSelectDate(dateISO),
    style: {
      position: "relative",
      aspectRatio: "1 / 1",
      border: "none",
      background: "transparent",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      gap: 3,
      padding: "6px 0 4px",
      cursor: "pointer",
      borderRadius: "var(--radius-md)",
      opacity: muted ? 0.55 : 1,
      fontFamily: "inherit"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: 28,
      height: 28,
      borderRadius: "var(--radius-full)",
      fontSize: "var(--body-sm-size)",
      fontWeight: isSel || isToday ? "var(--font-weight-bold)" : "var(--font-weight-medium)",
      background: isSel ? "var(--color-accent-300)" : "transparent",
      color: isSel ? "var(--color-accent-700)" : textColor,
      border: isToday && !isSel ? "1.5px solid var(--color-primary-400)" : "1.5px solid transparent",
      transition: "background var(--duration-fast) var(--ease-standard)"
    }
  }, dayNum), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 3,
      height: 6
    }
  }, (events || []).slice(0, 3).map((e, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 5,
      height: 5,
      borderRadius: "var(--radius-full)",
      background: TONE_DOT[e.tone] || TONE_DOT.primary
    }
  }))));
}
function MonthView({
  y,
  m,
  sel,
  today,
  byDate,
  onSelectDate
}) {
  const first = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) {
    const d = prevDays - first + 1 + i;
    cells.push({
      d,
      dateISO: iso(m === 0 ? y - 1 : y, (m + 11) % 12, d),
      muted: true,
      dow: i % 7
    });
  }
  for (let d = 1; d <= daysInMonth; d++) cells.push({
    d,
    dateISO: iso(y, m, d),
    muted: false,
    dow: (first + d - 1) % 7
  });
  while (cells.length % 7 !== 0) {
    const d = cells.length - (first + daysInMonth) + 1;
    cells.push({
      d,
      dateISO: iso(m === 11 ? y + 1 : y, (m + 1) % 12, d),
      muted: true,
      dow: cells.length % 7
    });
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      marginBottom: 4
    }
  }, WEEKDAYS.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: w,
    style: {
      textAlign: "center",
      fontSize: "var(--caption-size)",
      fontWeight: "var(--font-weight-bold)",
      padding: "6px 0",
      color: i === 0 ? "var(--color-danger)" : i === 6 ? "var(--color-primary-600)" : "var(--color-text-tertiary)"
    }
  }, w))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: 2
    }
  }, cells.map((c, i) => /*#__PURE__*/React.createElement(DayCell, {
    key: i,
    dayNum: c.d,
    dateISO: c.dateISO,
    sel: sel,
    today: today,
    dow: c.dow,
    muted: c.muted,
    events: byDate[c.dateISO],
    onSelectDate: onSelectDate
  }))));
}
function WeekView({
  y,
  m,
  sel,
  today,
  byDate,
  onSelectDate
}) {
  const base = new Date(sel);
  const start = new Date(base);
  start.setDate(base.getDate() - base.getDay());
  const days = Array.from({
    length: 7
  }, (_, i) => {
    const dt = new Date(start);
    dt.setDate(start.getDate() + i);
    return dt;
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: 6
    }
  }, days.map((dt, i) => {
    const di = iso(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const evs = byDate[di] || [];
    const isSel = di === sel;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => onSelectDate && onSelectDate(di),
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        padding: "10px 4px",
        minHeight: 130,
        border: `1.5px solid ${isSel ? "var(--color-primary-300)" : "var(--color-border)"}`,
        borderRadius: "var(--radius-md)",
        background: isSel ? "var(--color-primary-50)" : "var(--color-surface)",
        cursor: "pointer",
        fontFamily: "inherit"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--caption-size)",
        fontWeight: 700,
        color: i === 0 ? "var(--color-danger)" : i === 6 ? "var(--color-primary-600)" : "var(--color-text-tertiary)"
      }
    }, WEEKDAYS[i]), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--body-size)",
        fontWeight: 700,
        color: di === today ? "var(--color-primary-700)" : "var(--color-text-primary)"
      }
    }, dt.getDate()), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 3,
        width: "100%"
      }
    }, evs.slice(0, 3).map((e, j) => /*#__PURE__*/React.createElement("span", {
      key: j,
      style: {
        fontSize: 9,
        fontWeight: 700,
        color: "#fff",
        background: TONE_DOT[e.tone] || TONE_DOT.primary,
        borderRadius: 4,
        padding: "2px 4px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, e.title))));
  }));
}
function DayView({
  date,
  byDate
}) {
  const evs = byDate[date] || [];
  const d = new Date(date);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--h3-size)",
      fontWeight: 700,
      color: "var(--color-text-primary)",
      marginBottom: "var(--space-3)"
    }
  }, d.getMonth() + 1, "\uC6D4 ", d.getDate(), "\uC77C ", WEEKDAYS[d.getDay()], "\uC694\uC77C"), evs.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-8)",
      textAlign: "center",
      color: "var(--color-text-tertiary)",
      fontSize: "var(--body-sm-size)",
      background: "var(--color-surface-subtle)",
      borderRadius: "var(--radius-lg)"
    }
  }, "\uC608\uC815\uB41C \uC77C\uC815\uC774 \uC5C6\uC5B4\uC694") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, evs.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 14px",
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-md)",
      borderLeft: `4px solid ${TONE_DOT[e.tone] || TONE_DOT.primary}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      fontWeight: 700,
      color: "var(--color-text-tertiary)",
      minWidth: 44
    }
  }, e.time || "종일"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-size)",
      fontWeight: 500,
      color: "var(--color-text-primary)"
    }
  }, e.title)))));
}
Object.assign(__ds_scope, { Calendar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/Calendar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Chip — selectable filter token or input tag. Use for policy category
 * filters (전체 / 출산 / 양육 / 의료), and removable selections.
 */
function Chip({
  children,
  selected = false,
  leftIcon = null,
  onRemove,
  onClick,
  disabled = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const clickable = !!onClick || onRemove !== undefined;
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 36,
      padding: onRemove ? "0 8px 0 14px" : "0 14px",
      borderRadius: "var(--radius-full)",
      fontFamily: "var(--font-family-base)",
      fontSize: "var(--label-size)",
      fontWeight: "var(--font-weight-bold)",
      lineHeight: 1,
      cursor: disabled ? "not-allowed" : clickable ? "pointer" : "default",
      opacity: disabled ? 0.5 : 1,
      whiteSpace: "nowrap",
      background: selected ? "var(--color-primary-soft)" : hover && clickable ? "var(--color-surface-sunken)" : "var(--color-surface)",
      color: selected ? "var(--color-primary-soft-text)" : "var(--color-text-secondary)",
      border: `1.5px solid ${selected ? "var(--color-primary-300)" : "var(--color-border)"}`,
      transition: "background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
      ...style
    }
  }, rest), leftIcon, children, onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\uC81C\uAC70",
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: 20,
      height: 20,
      padding: 0,
      border: "none",
      borderRadius: "var(--radius-full)",
      background: "transparent",
      color: "inherit",
      cursor: "pointer",
      opacity: 0.7
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14,
    strokeWidth: 2.5
  })));
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Chip.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
/**
 * Modal dialog with backdrop. Mobile-friendly: centers on desktop, can render
 * as a bottom sheet. Controlled via `open` / `onClose`.
 */
function Modal({
  open,
  onClose,
  title,
  children,
  footer = null,
  sheet = false,
  width = 420,
  showClose = true
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 100,
      display: "flex",
      alignItems: sheet ? "flex-end" : "center",
      justifyContent: "center",
      padding: sheet ? 0 : "var(--space-5)",
      background: "rgba(26, 42, 47, 0.45)",
      backdropFilter: "blur(2px)",
      WebkitBackdropFilter: "blur(2px)",
      fontFamily: "var(--font-family-base)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: sheet ? "100%" : "100%",
      maxWidth: sheet ? "none" : width,
      background: "var(--color-surface)",
      borderRadius: sheet ? "var(--radius-xl) var(--radius-xl) 0 0" : "var(--radius-xl)",
      boxShadow: "var(--shadow-modal)",
      overflow: "hidden",
      maxHeight: "90vh",
      display: "flex",
      flexDirection: "column"
    }
  }, (title || showClose) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "var(--space-5) var(--space-5) var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "var(--h2-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)",
      letterSpacing: "var(--h2-spacing)"
    }
  }, title), showClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "x",
    variant: "ghost",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 var(--space-5) var(--space-5)",
      overflowY: "auto",
      fontSize: "var(--body-size)",
      fontWeight: "var(--font-weight-medium)",
      lineHeight: "var(--body-line)",
      color: "var(--color-text-secondary)"
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      padding: "var(--space-4) var(--space-5)",
      borderTop: "1px solid var(--color-border)"
    }
  }, footer)));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const TONES = {
  neutral: {
    icon: null,
    color: "var(--color-text-primary)",
    accent: "var(--color-primary-400)"
  },
  success: {
    icon: "check",
    color: "var(--color-success-text)",
    accent: "var(--color-success)"
  },
  warning: {
    icon: "alert-triangle",
    color: "var(--color-warning-text)",
    accent: "var(--color-warning)"
  },
  danger: {
    icon: "info",
    color: "var(--color-danger-text)",
    accent: "var(--color-danger)"
  },
  info: {
    icon: "bell",
    color: "var(--color-primary-700)",
    accent: "var(--color-primary-500)"
  }
};

/**
 * Toast — a transient message card. Render inside a fixed container; this is
 * the visual unit (does not manage its own timer/queue).
 */
function Toast({
  tone = "neutral",
  title,
  message,
  onClose,
  action,
  style = {}
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      width: "100%",
      maxWidth: 360,
      padding: "14px 16px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-floating)",
      border: "1px solid var(--color-border)",
      borderLeft: `4px solid ${t.accent}`,
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, t.icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.accent,
      display: "flex",
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--label-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)"
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--body-sm-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-secondary)",
      marginTop: title ? 2 : 0,
      lineHeight: 1.5
    }
  }, message), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, action)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose,
    style: {
      border: "none",
      background: "transparent",
      color: "var(--color-text-tertiary)",
      cursor: "pointer",
      padding: 2,
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox with label. Controlled via `checked` / `onChange`. */
function Checkbox({
  label,
  checked = false,
  disabled = false,
  onChange,
  id,
  style = {},
  ...rest
}) {
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "var(--font-family-base)",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 22,
      height: 22,
      flex: "none",
      borderRadius: 7,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: checked ? "var(--color-primary-bold)" : "var(--color-surface)",
      border: `1.5px solid ${checked ? "var(--color-primary-bold)" : "var(--color-border-strong)"}`,
      color: "#fff",
      transition: "background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)"
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 15,
    strokeWidth: 3
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-primary)"
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Native select styled to match Input, with a chevron affordance.
 * `options` is an array of { value, label } or plain strings.
 */
function Select({
  label,
  hint,
  error,
  options = [],
  size = "md",
  disabled = false,
  id,
  value,
  onChange,
  placeholder,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const height = size === "lg" ? 52 : 44;
  const borderColor = error ? "var(--color-danger)" : focus ? "var(--color-border-focus)" : "var(--color-border-strong)";
  const norm = options.map(o => typeof o === "string" ? {
    value: o,
    label: o
  } : o);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: "var(--label-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      height,
      background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
      border: `1.5px solid ${borderColor}`,
      borderRadius: "var(--radius-md)",
      boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
      transition: "border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      appearance: "none",
      WebkitAppearance: "none",
      MozAppearance: "none",
      flex: 1,
      height: "100%",
      border: "none",
      outline: "none",
      background: "transparent",
      padding: "0 40px 0 14px",
      fontFamily: "inherit",
      fontSize: "var(--body-size)",
      fontWeight: "var(--font-weight-medium)",
      color: value ? "var(--color-text-primary)" : "var(--color-text-tertiary)",
      cursor: "pointer"
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), norm.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 12,
      pointerEvents: "none",
      color: "var(--color-text-secondary)",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 20
  }))), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      color: error ? "var(--color-danger-text)" : "var(--color-text-tertiary)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Stepper.jsx
try { (() => {
/**
 * Number stepper with − / + controls. For settings like number of children,
 * reminder interval (days), age in months, etc. Supports a unit suffix.
 */
function Stepper({
  value = 0,
  min = 0,
  max = 99,
  step = 1,
  unit = "",
  disabled = false,
  onChange,
  size = "md",
  style = {}
}) {
  const h = size === "lg" ? 52 : 44;
  const btn = h - 8;
  const set = next => {
    const clamped = Math.min(max, Math.max(min, next));
    if (clamped !== value) onChange && onChange(clamped);
  };
  const StepBtn = ({
    icon,
    onClick,
    off
  }) => {
    const [hover, setHover] = React.useState(false);
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      disabled: off,
      onClick: onClick,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      "aria-label": icon === "minus" ? "감소" : "증가",
      style: {
        width: btn,
        height: btn,
        flex: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--radius-sm)",
        border: "none",
        background: off ? "transparent" : hover ? "var(--color-primary-soft)" : "var(--color-surface)",
        color: off ? "var(--color-text-tertiary)" : "var(--color-primary-soft-text)",
        cursor: off ? "not-allowed" : "pointer",
        transition: "background var(--duration-fast) var(--ease-standard)"
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: icon,
      size: 20,
      strokeWidth: 2.5
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: h,
      padding: 4,
      gap: 4,
      minWidth: 132,
      boxSizing: "border-box",
      background: "var(--color-surface)",
      border: "1.5px solid var(--color-border-strong)",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-family-base)",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement(StepBtn, {
    icon: "minus",
    off: disabled || value <= min,
    onClick: () => set(value - step)
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--h3-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)",
      minWidth: 28,
      textAlign: "center",
      fontVariantNumeric: "tabular-nums"
    }
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-secondary)",
      marginLeft: 2
    }
  }, unit)), /*#__PURE__*/React.createElement(StepBtn, {
    icon: "plus",
    off: disabled || value >= max,
    onClick: () => set(value + step)
  }));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/layout/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72
};

/**
 * Avatar — image, initials, or icon fallback. Soft pastel default background.
 */
function Avatar({
  src,
  name = "",
  size = "md",
  tone = "primary",
  icon = null,
  style = {},
  ...rest
}) {
  const px = SIZES[size] || (typeof size === "number" ? size : 40);
  const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const tones = {
    primary: {
      bg: "var(--color-primary-soft)",
      fg: "var(--color-primary-700)"
    },
    accent: {
      bg: "var(--color-accent-soft)",
      fg: "var(--color-accent-700)"
    },
    neutral: {
      bg: "var(--color-surface-sunken)",
      fg: "var(--color-text-secondary)"
    }
  };
  const t = tones[tone] || tones.primary;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: px,
      height: px,
      flex: "none",
      borderRadius: "var(--radius-full)",
      background: t.bg,
      color: t.fg,
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-family-base)",
      fontWeight: "var(--font-weight-bold)",
      fontSize: px * 0.38,
      lineHeight: 1,
      userSelect: "none",
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : icon ? icon : initials || "?");
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/layout/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card foundation — the base surface for all content tiles. Intentionally
 * generic at seed stage: compose it into ArticleCard / PolicyCard / etc later.
 *
 * surface: default | subtle | interactive
 * padding: compact | default | spacious | none
 * border:  none | default | selected
 */
function Card({
  surface = "default",
  padding = "default",
  border = "default",
  selected = false,
  onClick,
  as = "div",
  style = {},
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const interactive = surface === "interactive" || !!onClick;
  const bg = {
    default: "var(--color-surface)",
    subtle: "var(--color-surface-subtle)",
    interactive: hover ? "var(--color-surface-subtle)" : "var(--color-surface)"
  }[surface] || "var(--color-surface)";
  const pad = {
    none: 0,
    compact: "var(--card-pad-compact)",
    default: "var(--card-pad-default)",
    spacious: "var(--card-pad-spacious)"
  }[padding];
  const isSel = selected || border === "selected";
  const borderStyle = border === "none" && !isSel ? "1.5px solid transparent" : isSel ? "1.5px solid var(--color-primary-500)" : "1px solid var(--color-border)";
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => interactive && setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      boxSizing: "border-box",
      background: bg,
      padding: pad,
      border: borderStyle,
      borderRadius: "var(--radius-lg)",
      boxShadow: isSel ? "0 0 0 3px var(--color-primary-100)" : "var(--shadow-subtle)",
      cursor: interactive ? "pointer" : "default",
      transform: active && interactive ? "scale(0.99)" : "scale(1)",
      transition: "transform var(--duration-fast) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard), background var(--duration-fast) var(--ease-standard)",
      fontFamily: "var(--font-family-base)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Card.jsx", error: String((e && e.message) || e) }); }

// components/domain/PolicyScheduleCard.jsx
try { (() => {
const STATUS = {
  open: {
    tone: "success",
    label: "신청 가능"
  },
  soon: {
    tone: "warning",
    label: "곧 시작"
  },
  closing: {
    tone: "warning",
    label: "마감 임박"
  },
  closed: {
    tone: "neutral",
    label: "신청 마감"
  },
  applied: {
    tone: "primary",
    label: "신청 완료"
  }
};

/**
 * PolicyScheduleCard — a personalized subsidy/grant application item. Built by
 * composing Card + Badge + Button. Shows category, D-day, period, eligibility
 * tags, amount, and a primary action.
 */
function PolicyScheduleCard({
  title,
  category,
  amount,
  status = "open",
  dday,
  period,
  tags = [],
  onApply,
  onClick,
  style = {}
}) {
  const st = STATUS[status] || STATUS.open;
  const closed = status === "closed";
  const applied = status === "applied";
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    surface: onClick ? "interactive" : "default",
    onClick: onClick,
    padding: "default",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, category && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "accent",
    variant: "soft"
  }, category), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: st.tone,
    dot: status === "open"
  }, st.label)), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--h3-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)",
      letterSpacing: "var(--h3-spacing)"
    }
  }, title)), dday != null && !applied && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "none",
      textAlign: "center",
      padding: "6px 12px",
      borderRadius: "var(--radius-md)",
      background: closed ? "var(--color-surface-sunken)" : "var(--color-accent-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--h3-size)",
      fontWeight: "var(--font-weight-bold)",
      color: closed ? "var(--color-text-tertiary)" : "var(--color-accent-700)",
      lineHeight: 1
    }
  }, typeof dday === "number" ? `D-${dday}` : dday))), (period || tags.length > 0) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, period && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--body-sm-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "calendar",
    size: 15
  }), " ", period), tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--body-sm-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "map-pin",
    size: 15
  }), " ", tags.join(" · "))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      marginTop: 2
    }
  }, amount ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      color: "var(--color-text-tertiary)",
      fontWeight: 700
    }
  }, "\uC9C0\uC6D0\uAE08"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--h3-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-primary-700)"
    }
  }, amount)) : /*#__PURE__*/React.createElement("span", null), onApply && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: applied ? "secondary" : closed ? "secondary" : "primary",
    size: "sm",
    disabled: closed || applied,
    onClick: e => {
      e.stopPropagation();
      onApply(e);
    },
    rightIcon: !closed && !applied ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "arrow-right",
      size: 16
    }) : applied ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "check",
      size: 16
    }) : null
  }, applied ? "신청함" : closed ? "마감됨" : "신청하기")));
}
Object.assign(__ds_scope, { PolicyScheduleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/PolicyScheduleCard.jsx", error: String((e && e.message) || e) }); }

// components/domain/ReminderCard.jsx
try { (() => {
/**
 * ReminderCard — recurring childcare reminder (e.g. 쪽쪽이 교체, 칫솔 교체,
 * 영양제). Shows next-due timing with an urgency tone and a quick "완료" action.
 */
function ReminderCard({
  title,
  icon = "clock",
  interval,
  due,
  urgency = "normal",
  done = false,
  onDone,
  onClick,
  style = {}
}) {
  const tones = {
    overdue: {
      bg: "var(--color-danger-soft)",
      fg: "var(--color-danger-text)"
    },
    soon: {
      bg: "var(--color-warning-soft)",
      fg: "var(--color-warning-text)"
    },
    normal: {
      bg: "var(--color-primary-soft)",
      fg: "var(--color-primary-soft-text)"
    }
  };
  const t = tones[urgency] || tones.normal;
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    surface: onClick ? "interactive" : "default",
    onClick: onClick,
    padding: "default",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      opacity: done ? 0.6 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    tone: urgency === "overdue" ? "accent" : "primary",
    size: "lg",
    icon: /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: icon,
      size: 24
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--h3-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)",
      textDecoration: done ? "line-through" : "none"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 4
    }
  }, due && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--caption-size)",
      fontWeight: 700,
      color: t.fg,
      background: t.bg,
      padding: "3px 8px",
      borderRadius: "var(--radius-full)"
    }
  }, due), interval && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm-size)",
      fontWeight: "var(--font-weight-medium)",
      color: "var(--color-text-tertiary)"
    }
  }, interval, "\uB9C8\uB2E4"))), onDone && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": done ? "완료됨" : "완료 표시",
    onClick: e => {
      e.stopPropagation();
      onDone(!done);
    },
    style: {
      width: 40,
      height: 40,
      flex: "none",
      borderRadius: "var(--radius-full)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      border: `1.5px solid ${done ? "var(--color-success)" : "var(--color-border-strong)"}`,
      background: done ? "var(--color-success)" : "var(--color-surface)",
      color: done ? "#fff" : "var(--color-text-tertiary)",
      transition: "all var(--duration-fast) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 20,
    strokeWidth: 3
  })));
}
Object.assign(__ds_scope, { ReminderCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/ReminderCard.jsx", error: String((e && e.message) || e) }); }

// components/layout/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Divider — horizontal (default) or vertical hairline. */
function Divider({
  orientation = "horizontal",
  inset = 0,
  style = {},
  ...rest
}) {
  const horizontal = orientation === "horizontal";
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "separator",
    "aria-orientation": orientation,
    style: horizontal ? {
      height: 1,
      background: "var(--color-border)",
      width: "100%",
      margin: `0 ${inset}px`,
      alignSelf: "stretch",
      ...style
    } : {
      width: 1,
      background: "var(--color-border)",
      alignSelf: "stretch",
      margin: `${inset}px 0`,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Divider.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/AppShell.jsx
try { (() => {
/* global React */
const {
  IconButton,
  Icon
} = window.INeedDesignSystem_a33be3;
const TABS = [{
  id: "calendar",
  icon: "calendar",
  label: "캘린더"
}, {
  id: "policy",
  icon: "wallet",
  label: "지원금"
}, {
  id: "reminders",
  icon: "bell",
  label: "리마인더"
}];

/** Phone frame + top app bar + bottom tab nav. Children render in the scroll area. */
function AppShell({
  tab,
  onTab,
  onOpenSettings,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 390,
      height: 800,
      margin: "0 auto",
      position: "relative",
      background: "var(--color-bg)",
      borderRadius: 40,
      overflow: "hidden",
      boxShadow: "var(--shadow-modal)",
      border: "1px solid var(--color-border)",
      fontFamily: "var(--font-family-base)",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "52px 20px 14px",
      background: "var(--color-surface)",
      borderBottom: "1px solid var(--color-border)",
      flex: "none"
    }
  }, title ? /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: "var(--h1-size)",
      fontWeight: "var(--font-weight-bold)",
      color: "var(--color-text-primary)",
      letterSpacing: "var(--h1-spacing)"
    }
  }, title) : /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.ineedLogo || "../../assets/logos/ineed-logo-en.png",
    alt: "iNeed",
    style: {
      height: 26
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    name: "bell",
    variant: "ghost",
    "aria-label": "\uC54C\uB9BC"
  }), /*#__PURE__*/React.createElement(IconButton, {
    name: "settings",
    variant: "ghost",
    "aria-label": "\uC124\uC815",
    onClick: onOpenSettings
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: "auto",
      padding: "20px var(--screen-gutter, 20px) 96px"
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      display: "flex",
      padding: "8px 12px 24px",
      gap: 4,
      background: "var(--color-surface)",
      borderTop: "1px solid var(--color-border)"
    }
  }, TABS.map(t => {
    const active = t.id === tab;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      type: "button",
      onClick: () => onTab(t.id),
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        padding: "8px 0",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: active ? "var(--color-primary-700)" : "var(--color-text-tertiary)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: t.icon,
      size: 24,
      strokeWidth: active ? 2.4 : 2
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: active ? 700 : 500
      }
    }, t.label));
  })));
}
window.AppShell = AppShell;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const {
  Calendar,
  PolicyScheduleCard,
  Avatar,
  Icon,
  Badge
} = window.INeedDesignSystem_a33be3;
const EVENTS = [{
  date: "2026-06-23",
  title: "영아수당",
  tone: "primary"
}, {
  date: "2026-06-25",
  title: "첫만남 이용권",
  tone: "accent",
  time: "09:00"
}, {
  date: "2026-06-25",
  title: "산후조리비",
  tone: "success",
  time: "종일"
}, {
  date: "2026-06-28",
  title: "기저귀 바우처",
  tone: "warning"
}, {
  date: "2026-07-02",
  title: "영아수당",
  tone: "primary"
}];
const POLICIES = {
  "2026-06-25": [{
    title: "첫만남 이용권",
    category: "출산",
    status: "open",
    dday: 2,
    amount: "200만원",
    period: "6.25 – 7.24",
    tags: ["서울 강남구", "소득 3구간"]
  }, {
    title: "산후조리비 지원",
    category: "의료",
    status: "open",
    dday: 2,
    amount: "100만원",
    period: "6.25 – 9.25",
    tags: ["서울시", "소득 무관"]
  }],
  "2026-06-28": [{
    title: "기저귀·조제분유 바우처",
    category: "양육",
    status: "soon",
    dday: 5,
    amount: "월 10만원",
    period: "6.28 시작",
    tags: ["전국", "0~24개월"]
  }],
  "2026-06-23": [{
    title: "영아수당",
    category: "양육",
    status: "closing",
    dday: 0,
    amount: "월 70만원",
    period: "오늘 마감",
    tags: ["전국", "0~11개월"]
  }]
};

/** Home: child header + calendar + selected-day policy schedule. */
function HomeScreen() {
  const [view, setView] = React.useState("month");
  const [date, setDate] = React.useState("2026-06-25");
  const dayPolicies = POLICIES[date] || [];
  const d = new Date(date);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    tone: "accent",
    size: "lg",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "baby",
      size: 26
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--h3-size)",
      fontWeight: 700,
      color: "var(--color-text-primary)"
    }
  }, "\uC724\uC11C \xB7 14\uAC1C\uC6D4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 4,
      fontSize: "var(--body-sm-size)",
      color: "var(--color-text-secondary)",
      fontWeight: 500,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 14
  }), " \uC11C\uC6B8 \uAC15\uB0A8\uAD6C \xB7 \uC18C\uB4DD 3\uAD6C\uAC04"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-xl)",
      padding: 16,
      boxShadow: "var(--shadow-subtle)"
    }
  }, /*#__PURE__*/React.createElement(Calendar, {
    view: view,
    value: date,
    year: 2026,
    month: 5,
    events: EVENTS,
    onChangeView: setView,
    onSelectDate: setDate,
    onNavigate: () => {}
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "var(--h2-size)",
      fontWeight: 700,
      color: "var(--color-text-primary)"
    }
  }, d.getMonth() + 1, "\uC6D4 ", d.getDate(), "\uC77C"), /*#__PURE__*/React.createElement(Badge, {
    tone: "primary"
  }, dayPolicies.length, "\uAC74")), dayPolicies.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      textAlign: "center",
      color: "var(--color-text-tertiary)",
      fontSize: "var(--body-sm-size)",
      background: "var(--color-surface-subtle)",
      borderRadius: "var(--radius-lg)"
    }
  }, "\uC774 \uB0A0\uC740 \uC2E0\uCCAD\uD560 \uC9C0\uC6D0\uC774 \uC5C6\uC5B4\uC694") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, dayPolicies.map((p, i) => /*#__PURE__*/React.createElement(PolicyScheduleCard, _extends({
    key: i
  }, p, {
    onApply: () => {}
  }))))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/PolicyScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const {
  PolicyScheduleCard,
  Chip
} = window.INeedDesignSystem_a33be3;
const ALL = [{
  title: "첫만남 이용권",
  category: "출산",
  status: "open",
  dday: 2,
  amount: "200만원",
  period: "6.25 – 7.24",
  tags: ["서울 강남구", "소득 3구간"],
  cat: "출산"
}, {
  title: "영아수당",
  category: "양육",
  status: "closing",
  dday: 0,
  amount: "월 70만원",
  period: "오늘 마감",
  tags: ["전국", "0~11개월"],
  cat: "양육"
}, {
  title: "산후조리비 지원",
  category: "의료",
  status: "open",
  dday: 2,
  amount: "100만원",
  period: "6.25 – 9.25",
  tags: ["서울시"],
  cat: "의료"
}, {
  title: "기저귀·조제분유 바우처",
  category: "양육",
  status: "soon",
  dday: 5,
  amount: "월 10만원",
  period: "6.28 시작",
  tags: ["전국", "0~24개월"],
  cat: "양육"
}, {
  title: "아동수당",
  category: "양육",
  status: "applied",
  amount: "월 10만원",
  period: "신청 완료",
  tags: ["전국"],
  cat: "양육"
}, {
  title: "산모·신생아 건강관리",
  category: "의료",
  status: "closed",
  amount: "차등 지원",
  period: "마감됨",
  tags: ["서울시"],
  cat: "의료"
}];
const CATS = ["전체", "출산", "양육", "의료"];

/** Policy list with category filter chips. */
function PolicyScreen() {
  const [cat, setCat] = React.useState("전체");
  const list = cat === "전체" ? ALL : ALL.filter(p => p.cat === cat);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--body-size)",
      fontWeight: 500,
      color: "var(--color-text-secondary)",
      lineHeight: "var(--body-line)"
    }
  }, "\uC724\uC11C\uC758 \uC870\uAC74\uC5D0 \uB9DE\uB294 \uC9C0\uC6D0 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--color-primary-700)"
    }
  }, ALL.length, "\uAC74"), "\uC744 \uBAA8\uC558\uC5B4\uC694."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, CATS.map(c => /*#__PURE__*/React.createElement(Chip, {
    key: c,
    selected: cat === c,
    onClick: () => setCat(c)
  }, c))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, list.map((p, i) => /*#__PURE__*/React.createElement(PolicyScheduleCard, _extends({
    key: i
  }, p, {
    onApply: () => {}
  })))));
}
window.PolicyScreen = PolicyScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/PolicyScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/RemindersScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const {
  ReminderCard,
  Button,
  Icon
} = window.INeedDesignSystem_a33be3;
const SEED = [{
  id: 1,
  title: "쪽쪽이 교체",
  icon: "baby",
  interval: "2주",
  due: "오늘",
  urgency: "soon",
  done: false
}, {
  id: 2,
  title: "젖병 소독",
  icon: "heart",
  interval: "1일",
  due: "오후 8시",
  urgency: "normal",
  done: false
}, {
  id: 3,
  title: "칫솔 교체",
  icon: "gift",
  interval: "3개월",
  due: "2일 지남",
  urgency: "overdue",
  done: false
}, {
  id: 4,
  title: "영양제 (비타민 D)",
  icon: "clock",
  interval: "1일",
  due: "완료",
  urgency: "normal",
  done: true
}];

/** Reminders page — recurring childcare tasks with done toggles. */
function RemindersScreen() {
  const [items, setItems] = React.useState(SEED);
  const toggle = (id, done) => setItems(xs => xs.map(x => x.id === id ? {
    ...x,
    done,
    due: done ? "완료" : x.due
  } : x));
  const todo = items.filter(x => !x.done);
  const complete = items.filter(x => x.done);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--body-size)",
      fontWeight: 500,
      color: "var(--color-text-secondary)"
    }
  }, "\uC624\uB298 \uCC59\uAE38 \uC77C ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--color-primary-700)"
    }
  }, todo.length, "\uAC1C")), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    })
  }, "\uCD94\uAC00")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, todo.map(r => /*#__PURE__*/React.createElement(ReminderCard, _extends({
    key: r.id
  }, r, {
    onDone: d => toggle(r.id, d)
  })))), complete.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--caption-size)",
      fontWeight: 700,
      color: "var(--color-text-tertiary)",
      textTransform: "uppercase",
      letterSpacing: "0.05em"
    }
  }, "\uC644\uB8CC\uB428"), complete.map(r => /*#__PURE__*/React.createElement(ReminderCard, _extends({
    key: r.id
  }, r, {
    onDone: d => toggle(r.id, d)
  })))));
}
window.RemindersScreen = RemindersScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/RemindersScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/SettingsScreen.jsx
try { (() => {
/* global React */
const {
  Stepper,
  SegmentedControl,
  Select,
  Switch,
  Divider,
  Avatar,
  Icon,
  IconButton,
  Button
} = window.INeedDesignSystem_a33be3;
function Row({
  label,
  hint,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      padding: "14px 0"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--body-size)",
      fontWeight: 700,
      color: "var(--color-text-primary)"
    }
  }, label), hint && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--caption-size)",
      color: "var(--color-text-tertiary)",
      marginTop: 2
    }
  }, hint)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "none"
    }
  }, children));
}
function Section({
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--caption-size)",
      fontWeight: 700,
      color: "var(--color-text-tertiary)",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      marginBottom: 4
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-lg)",
      padding: "2px 16px",
      boxShadow: "var(--shadow-subtle)"
    }
  }, children));
}

/** Settings: child info, eligibility criteria (income/region/age), notifications. */
function SettingsScreen() {
  const [children, setChildren] = React.useState(1);
  const [income, setIncome] = React.useState("3");
  const [region, setRegion] = React.useState("gangnam");
  const [months, setMonths] = React.useState(14);
  const [notifyApply, setNotifyApply] = React.useState(true);
  const [notifyRemind, setNotifyRemind] = React.useState(true);
  const [notifyDeadline, setNotifyDeadline] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    tone: "accent",
    size: "xl",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "baby",
      size: 32
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--h2-size)",
      fontWeight: 700,
      color: "var(--color-text-primary)"
    }
  }, "\uC724\uC11C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--body-sm-size)",
      color: "var(--color-text-secondary)",
      fontWeight: 500
    }
  }, "2025\uB144 4\uC6D4\uC0DD \xB7 ", months, "\uAC1C\uC6D4")), /*#__PURE__*/React.createElement(IconButton, {
    name: "settings",
    variant: "soft",
    "aria-label": "\uD504\uB85C\uD544 \uD3B8\uC9D1"
  })), /*#__PURE__*/React.createElement(Section, {
    title: "\uB9DE\uCDA4 \uC870\uAC74"
  }, /*#__PURE__*/React.createElement(Row, {
    label: "\uC790\uB140 \uC218",
    hint: "\uC2E0\uCCAD \uAC00\uB2A5 \uC9C0\uC6D0\uC774 \uB2EC\uB77C\uC838\uC694"
  }, /*#__PURE__*/React.createElement(Stepper, {
    value: children,
    min: 1,
    max: 6,
    unit: "\uBA85",
    onChange: setChildren
  })), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement(Row, {
    label: "\uC544\uC774 \uB098\uC774",
    hint: "\uAC1C\uC6D4 \uC218 \uAE30\uC900"
  }, /*#__PURE__*/React.createElement(Stepper, {
    value: months,
    min: 0,
    max: 120,
    unit: "\uAC1C\uC6D4",
    onChange: setMonths
  }))), /*#__PURE__*/React.createElement(Section, {
    title: "\uC18C\uB4DD \uAD6C\uAC04"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 0"
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: [{
      value: "1",
      label: "1구간"
    }, {
      value: "2",
      label: "2구간"
    }, {
      value: "3",
      label: "3구간"
    }, {
      value: "4",
      label: "4구간"
    }],
    value: income,
    onChange: setIncome
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--caption-size)",
      color: "var(--color-text-tertiary)",
      marginTop: 8
    }
  }, "\uAC74\uAC15\uBCF4\uD5D8\uB8CC \uB0A9\uBD80\uC561 \uAE30\uC900 \xB7 \uC911\uC704\uC18C\uB4DD 100~120%"))), /*#__PURE__*/React.createElement(Section, {
    title: "\uAC70\uC8FC \uC9C0\uC5ED"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 0"
    }
  }, /*#__PURE__*/React.createElement(Select, {
    value: region,
    onChange: e => setRegion(e.target.value),
    options: [{
      value: "gangnam",
      label: "서울특별시 강남구"
    }, {
      value: "songpa",
      label: "서울특별시 송파구"
    }, {
      value: "bundang",
      label: "경기도 성남시 분당구"
    }]
  }))), /*#__PURE__*/React.createElement(Section, {
    title: "\uC54C\uB9BC"
  }, /*#__PURE__*/React.createElement(Row, {
    label: "\uC2E0\uCCAD \uC2DC\uC791 \uC54C\uB9BC",
    hint: "\uAE30\uAC04\uC774 \uC5F4\uB9AC\uBA74 \uC54C\uB824\uB4DC\uB824\uC694"
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: notifyApply,
    onChange: setNotifyApply
  })), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement(Row, {
    label: "\uB9C8\uAC10 \uC784\uBC15 \uC54C\uB9BC",
    hint: "\uB9C8\uAC10 3\uC77C \uC804"
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: notifyDeadline,
    onChange: setNotifyDeadline
  })), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement(Row, {
    label: "\uB9AC\uB9C8\uC778\uB354 \uC54C\uB9BC",
    hint: "\uCABD\uCABD\uC774\xB7\uC816\uBCD1 \uAD50\uCCB4 \uB4F1"
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: notifyRemind,
    onChange: setNotifyRemind
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    fullWidth: true,
    size: "lg"
  }, "\uC800\uC7A5\uD558\uAE30"));
}
window.SettingsScreen = SettingsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/SettingsScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Calendar = __ds_scope.Calendar;

__ds_ns.PolicyScheduleCard = __ds_scope.PolicyScheduleCard;

__ds_ns.ReminderCard = __ds_scope.ReminderCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Divider = __ds_scope.Divider;

})();
