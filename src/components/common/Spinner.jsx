const Spinner = ({ light = false }) => (
  <div className={`spinner ${light ? "spinner--light" : ""}`} />
);

export default Spinner;
