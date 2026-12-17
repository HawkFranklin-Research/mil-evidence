"""Generate the public page index from the archived location data."""
from pathlib import Path
import json,math
root=Path(__file__).resolve().parents[1]
papers=json.loads((root/'data/evidence-coordinates.json').read_text())
assert len(papers)==len({p['study'] for p in papers})==62
boxes=mapped=0
for p in papers:
    assert len(p['fields'])==len({f['field'] for f in p['fields']})==23
    for f in p['fields']:
        entries=[]
        for loc in f['locations']:
            x,y,z,w=loc['coordinates']
            assert all(map(math.isfinite,[x,y,z,w])) and 0<=x<z and 0<=y<w
            assert isinstance(loc['page'],int) and loc['page']>0
            boxes+=1
            entry={k:v for k,v in loc.items() if k in ('page','section')}
            if entry not in entries: entries.append(entry)
        f['locations']=entries
        mapped+=bool(entries)
assert (boxes,mapped)==(3921,1412)
(root/'evidence.json').write_text(json.dumps(papers,ensure_ascii=False,indent=1)+'\n')
