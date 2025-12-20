# mini-ex7
code 1: the output was 1 4 3 2 because 1 and 4 are synchronous so they run first, then the promise 3 goes to the micro task queue and then 2 goes to the macrotask queue and The event loop clears microtasks before macrotasks.    
code 2: the output was 2 4 1 3 because the set timeout(1) is queued, promise callback run before any set timeout, then nested promise runs(4), then 1 and 3 run in the order they were queued.  
code 3: the output was 4 1 5 2 3 because 4 runs right away then demo starts until await so 1 runs, await stops demo so the main thread continues and 5 runs, then async resumes and 2 and 3 run.    
code 4: the output was 6 4 1 2 3 5 7. explenation: level 1 starts so 6 runs then await level 2 pauses level 1, then level 2 starts so 4 runs then await level 3 pauses level 2 and level 3 starts so 1 runs, then in level 3 the execution of promise runs immediately so 2 runs, and the promise is resolved and then 3 runs, then level 2 resums so 5 runs, then level 1 resumes and 7 runs.      
code 5: the output was 6 4 1 2 7 3 5. explanation: 6 runs immediately in level 1, but now there is no await so level 2 called but level 1 doesnt stop, so 4 runs in level 2, then await level 3 pauses level 2, and level 3 starts so 1 runs, promise executor runs immediately so 2 runs, and level 3 pauses and schedules 3 as a micro task, now because level 1 didnt pause so 7 runs, then micro tasks resumes so level 3 resumes and 3 runs, then level 2 resumes and 5 is printed.     

https://github.com/ori11142-ux/mini-ex7.git
