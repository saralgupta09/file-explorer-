import {useState} from 'react';
import FileNode from './components/FileNode'
export default function App () {
  
  const [openMap,setOpenMap] = useState({});
  const [tree,setTree] = useState(
     [
  {
    id: 1,
    name: "src",
    type: "folder",
    children: [
      {
        id: 2,
        name: "App.js",
        type: "file"
      },
      {
        id: 3,
        name: "components",
        type: "folder",
        children: [
          {
            id: 4,
            name: "Button.js",
            type: "file"
          },
          {
            id:5,
            name:'movie',
            type:'file'
          }

        ]
      }
    ]
    
    
  }
  ]
  );

  function toggleNode(id) {
    setOpenMap(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  }
function handleClickFolder(id) {
  const newFolder = {
    id: Date.now(),
    name: "New Folder",
    type: "folder",
    children: []
  };

  setTree(prevTree => addNode(prevTree, id, newFolder));
}
function addNode(tree, targetId, newNode) {
  return tree.map(node => {

    // If this is the folder we want
    if (node.id === targetId && node.type === "folder") {
      return {
        ...node,
        children: [...node.children, newNode]
      };
    }

    // If node has children → recurse
    if (node.children) {
      return {
        ...node,
        children: addNode(node.children, targetId, newNode)
      };
    }

    return node;
  });
}
function handleClickFile(id,name) {
  const newFile = {
    id: Date.now(),
    name: name,
    type: "file"
  };

  setTree(prevTree => addNode(prevTree, id, newFile));
}
function handleClickFolder(id,name) {
  const newFolder = {
    id: Date.now(),
    name: name,
    type: "folder",
    children: []
  };

  setTree(prevTree => addNode(prevTree, id, newFolder));
}



  return (
    <div>
      {tree.map(node=>(
        <FileNode
          key={node.id} 
          node={node}
          toggleNode={toggleNode}
          isOpen={openMap[node.id] || false}
          openMap={openMap}
          handleClickFolder={handleClickFolder}
          handleClickFile={handleClickFile}
          />
      ))}
    </div>


  );



}