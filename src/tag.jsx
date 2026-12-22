export default function CustomTags({renderTask,onRemove,onSwap}){
 

    return(
        <>
 
      {renderTask.map((task) => (
        <span 
        key={task} 
        className="tag"
        onClick={() => onSwap(task)}>
          {task}<button
            className="tag-close"
            onClick={() => onRemove(task)}
            aria-label={`Remove ${task}`}
          >
            ×
          </button>
        </span>
      ))}
 
        </>
    )
}