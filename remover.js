function remove_shorts() 
{
    var shorts = document.querySelectorAll('ytd-rich-section-renderer');
    shorts.forEach(element => {
        element.remove();
    });
    var shorts = document.querySelectorAll('ytd-reel-shelf-renderer');
    shorts.forEach(element => {
        element.remove();
    });

    const mutationObserver = new MutationObserver(function (mutations)
    {
        mutations.forEach(function(mutation)
        {
            if (mutation.addedNodes.length > 0)
            {
                if (mutation.addedNodes[0].tagName == "YTD-RICH-SECTION-RENDERER" || mutation.addedNodes[0].tagName == "YTD-REEL-SHELF-RENDERER")
                {
                    mutation.addedNodes[0].remove();
                    console.log("removed");
                }
                
            }
        })
    })

    const parent = document.querySelector("#contents");

    mutationObserver.observe(parent, { childList: true });
}

setTimeout(remove_shorts, 1200); // Wait 1.25 seconds before running
