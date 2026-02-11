/**
 * @param {'warn' | 'info' | 'error'} type
 */
const Alert = ({ type = "info", children }) => (
  <div className={`alert alert--${type}`}>
    {children}
  </div>
);

export default Alert;
