import {useState} from 'react';

export default function FileNode ({node,toggleNode,isOpen,openMap,handleClickFolder,handleClickFile}) {
    
    const [isCreating,setIsCreating] = useState(false);
    const [createType,setCreateType] = useState('file');
    const [inputValue,setInputValue] = useState('');



    if(node.type == 'file'){
        return <div style={{marginLeft:'20px'}}>📄 {node.name}</div>;
    }
    return (

        <div style={{marginLeft:'20px'}}>

            <div onClick={() => toggleNode(node.id)} >
                 📁 {node.name}
            </div>
            {
                isOpen && (
                    
                    <div>
                        <button onClick={(e) => {
                            e.stopPropagation();
                            setIsCreating(true);
                            setCreateType('file');
                            }}>file+</button>


                        <button onClick={(e) => {
                            e.stopPropagation();
                            setIsCreating(true);
                            setCreateType('folder');
                            
                        }}>folder+</button>
                        <hr></hr>
                        {isCreating && ( <input  type='text' placeholder='Enter name' onKeyDown={(e) => {
                            if(e.key === 'Enter'){

                                if(!inputValue.trim())  return;
                                if(createType == 'file') {
                                    handleClickFile(node.id,inputValue);
                                } else {
                                    handleClickFolder(node.id,inputValue);
                                }
                                setIsCreating(false);
                            }

                        }} 
                            onChange={(e) => {setInputValue(e.target.value)}}
                        />)}


                        {node.children.map(child=>(
                            <FileNode 
                            key={child.id} 
                            node={child}
                            toggleNode={toggleNode}
                            isOpen={openMap[child.id] || false}
                            openMap={openMap}
                            handleClickFile={handleClickFile}
                            handleClickFolder={handleClickFolder}
                            />
                        ))}
                    </div>
                )
            }
        </div>
    );
}