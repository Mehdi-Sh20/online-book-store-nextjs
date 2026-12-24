

export default function author() {

  const values = ["Bear Grylls", "Dikkon Eberhart", "Jenkins, Bill", "Mark A Paustian", "Michael, Gaitley E.", "Bob Hartman; Catalina Echeverri"];

  return (
    
    <div className="mt-5">
      <p className="font-semibold mb-3 text-gray-600">Author</p>
      <ul className="space-y-3 mx-5">
        {
          values.map((item, index) => (
            <li key={`${item}-${index}`}
              className="flex items-center text-sm text-gray-500 cursor-pointer">
              <label htmlFor={`checking-${index}`} 
            >
              <input type="checkbox" 
                id={`checking-${index}`} className="mr-2 accent-blue-600 cursor-pointer"
              />
                {item}
              </label>
            </li>
          ))
        }
      </ul>
    </div>
  );
}
