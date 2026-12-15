import { useState } from "react";
import {
  animated,
  config,
  useChain,
  useSpring,
  useSpringRef,
} from "@react-spring/web";
import "./styles.css";

interface CheckboxProps {
  isChecked: boolean;
  onToggle: () => void;
}

function Checkbox({ isChecked, onToggle }: CheckboxProps) {
  const [checkmarkLength, setCheckmarkLength] = useState(0);

  const checkboxAnimationRef = useSpringRef();
  const checkboxAnimationStyle = useSpring({
    backgroundColor: isChecked ? "#1BD97B" : "#fff",
    borderColor: isChecked ? "#1BD97B" : "#ddd",
    config: config.gentle,
    ref: checkboxAnimationRef,
  });

  const checkmarkAnimationRef = useSpringRef();
  const checkmarkAnimationStyle = useSpring({
    x: isChecked ? 0 : checkmarkLength,
    config: config.gentle,
    ref: checkmarkAnimationRef,
  });

  useChain(
    isChecked
      ? [checkboxAnimationRef, checkmarkAnimationRef]
      : [checkmarkAnimationRef, checkboxAnimationRef],
    [0, 0.1],
  );

  return (
    <label className="checkbox-label">
      <input type="checkbox" checked={isChecked} onChange={onToggle} />
      <animated.svg
        style={checkboxAnimationStyle}
        className={`checkbox ${isChecked ? "checkbox--active" : ""}`}
        aria-hidden="true"
        viewBox="0 0 15 11"
        fill="none"
      >
        <animated.path
          d="M1 4.5L5 9L14 1"
          strokeWidth="2"
          stroke="#fff"
          ref={(path: SVGPathElement | null) => {
            if (path?.getTotalLength) setCheckmarkLength(path.getTotalLength());
          }}
          strokeDasharray={checkmarkLength}
          strokeDashoffset={checkmarkAnimationStyle.x}
        />
      </animated.svg>
      Send as a dropshipper
    </label>
  );
}

export default Checkbox;
