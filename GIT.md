Create branch	git switch -c name
Change branch	git switch name
Delete branch	git branch -d name
Push branch	    git push -u origin name
Pull code	    git pull
Fetch updates	git fetch
Merge branch	git merge name
Check status	git status
Stage files 	git add .
Commit	        git commit -m "message"
See branches	git branch -a


Run Upload ser  node uploadServer.js
Run DB          npx json-server db.json    
Run Server      npm run dev

git add .
git commit -m "----"
git push


git push origin --delete main
git branch main ca8f8ab

origin = Old repository.
second = New repository.
git push origin ShoeCraft = Push to old repository.
git push second ShoeCraft = Push to new repository.


git branch | ForEach-Object {
    $branch = $_.Trim().TrimStart('*').Trim()
    if ($branch -ne "ShoeCraft") {
        git branch -D $branch
    }
}


fetch to no branch ==============================

git init -b main
git remote add origin https://github.com/WorkSpace-Nirmal/ShoeCraft-BackEnd.git
git fetch origin
git branch -a