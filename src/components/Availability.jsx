const Availability = ({ isAvailable }) => {
  return (
    <div>
      {isAvailable ? (
        <span style={{ color: 'rgb(var(--color-primary))', border : '2px solid rgb(var(--color-primary))', padding:'10px', borderRadius: '12px' }}>● Available for Work</span>
      ) : (
        <span style={{ color: 'red' , border : '2px solid red', padding:'10px', borderRadius: '12px'}}>○ Not Available</span>
      )}
    </div>
  );
};

export default Availability
