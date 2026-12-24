
const RatingDisplay = () => {

  return (

    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontSize: '18px', fontWeight: 'bold', margin: '3px' }}>4.8</span>

      <span style={{ display: 'flex', alignItems: 'center' }}>

        <i className="fa fa-star" style={{ color: 'orange', padding: '2px' }}></i>
        <i className="fa fa-star" style={{ color: 'orange', padding: '2px' }}></i>
        <i className="fa fa-star" style={{ color: 'orange', padding: '2px' }}></i>
        <i className="fa fa-star" style={{ color: 'orange', padding: '2px' }}></i>

        {/* Half Star: */}
        <span style={{ position: 'relative', width: '18px', height: '18px', marginLeft: '2px' }}>

          <i className="fa fa-star" style={{ color: 'gray', position: 'absolute', top: 0, left: 0, width: '18px', height: '18px' }}></i>

          <i className="fa fa-star" style={{ color: 'orange', position: 'absolute', top: 0, left: 0, clipPath: 'inset(0 50% 0 0)', width: '18px', height: '18px' }}></i>

        </span>
      </span>
      <span style={{ fontSize: '15px', color: '#555' }}>592 ratings</span>
    </div>
        
  );
};

export default RatingDisplay;
