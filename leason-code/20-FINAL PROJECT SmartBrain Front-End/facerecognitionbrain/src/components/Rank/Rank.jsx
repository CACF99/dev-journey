

const Rank =(name)=>{

return(
    
   <div className="tc">
    <div className="white f3 ">
        {`${name.name} , your current entry count is...`}
    </div>
    <div className="white f1 ">
        {name.entries}
    </div>
   </div>
)

};
export default Rank;