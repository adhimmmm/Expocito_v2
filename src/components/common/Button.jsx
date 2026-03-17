const Button = (props) => {
  const { children = "Button", click = () => {}, style = ""} = props;

  return (
    <button onClick={click} className={style}>
      {children}
    </button>
  );
};

export default Button;
