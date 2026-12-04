import{cO as x}from"./SaveSystem-CUMmgRDz.js";function C(u,d,g){let o=d.getNpcs()[0]?.id??null;const t=document.createElement("aside");t.className="sim-dev-inspector",t.setAttribute("data-testid","sim-dev-inspector"),t.innerHTML=`
    <div class="inspector-header">
      <strong>Dev Inspector (?dev)</strong>
      <span class="inspector-perf" data-testid="inspector-perf"></span>
    </div>
    <div class="inspector-npc-detail" data-testid="inspector-npc-detail"></div>
    <div class="inspector-presence" data-testid="inspector-presence"></div>
    <div class="inspector-log">
      <div class="inspector-subhead">Recent Decisions</div>
      <ul class="inspector-log-list" data-testid="inspector-log-list"></ul>
    </div>
  `,u.appendChild(t);const $=t.querySelector(".inspector-perf"),m=t.querySelector(".inspector-npc-detail"),l=t.querySelector(".inspector-presence"),h=t.querySelector(".inspector-log-list");let c="";const p=()=>{const n=d.getInspectorSnapshot(),e=n.npcs.find(s=>s.id===o)??n.npcs[0]??null;e&&!o&&(o=e.id);const r=d.peopleHere("reservoir.lil-jays"),v=[n.clock.tickCount,o,n.cameraInArea,n.paused,n.speedMultiplier,n.recentDecisions.length,r.map(s=>s.characterId).join(",")].join("|");if(v===c)return;if(c=v,$.textContent=`${n.perf.mode} · avg ${n.perf.avgStepMs.toFixed(3)}ms (max ${n.perf.maxStepMs.toFixed(3)}ms)`,e){const s=e.path.slice(e.pathIndex).join(" -> ")||"(at destination)",i=e.interruptedGoal?`${e.interruptedGoal.activity} (${e.interruptedGoal.destinationLabel})`:"none",S=n.controllerKinds?.[e.id]??"ordinary",a=n.agencyStates?.[e.id],k=a?.activeAgenda?`${a.activeAgenda.kind} · ${a.activeAgenda.movementPurpose} (score ${a.activeAgenda.utilityScore.toFixed(1)})`:"baseline schedule",b=a&&a.adjustments.length>0?a.adjustments.map(j=>j.kind).join(", "):"none";m.innerHTML=`
        <div class="inspector-row">
          <strong>${e.displayName}</strong>
          <span class="badge ${e.isCanonical?"badge-canon":"badge-test"}">
            ${e.isCanonical?"Canonical":"Test Resident"}
          </span>
          <span class="badge">${S==="hero"?"Hero Controller":"Ordinary Controller"}</span>
          ${e.affiliation?`<span class="badge badge-faction">${e.affiliation}</span>`:""}
        </div>
        <div class="inspector-kv"><span>ID:</span><code>${e.id}</code></div>
        <div class="inspector-kv"><span>Agenda:</span><span>${k}</span></div>
        <div class="inspector-kv"><span>Demeanor / Fatigue:</span><span>${a?.demeanorCue??"relaxed"} · fatigue ${((a?.socialFatigue??0)*100).toFixed(0)}%</span></div>
        <div class="inspector-kv"><span>Adjustments:</span><span>${b}</span></div>
        <div class="inspector-kv"><span>Activity:</span><span>${e.goal.activity} (${e.locomotion})</span></div>
        <div class="inspector-kv"><span>Destination:</span><span>${e.goal.destinationLabel} [<code>${e.goal.destinationId}</code>]</span></div>
        <div class="inspector-kv"><span>Reason:</span><span>${e.goal.reason}</span></div>
        <div class="inspector-kv"><span>Interrupted:</span><span>${i}</span></div>
        <div class="inspector-kv"><span>Coords:</span><code>(${e.x.toFixed(1)}, ${e.z.toFixed(1)})</code></div>
        <div class="inspector-kv"><span>Path:</span><code class="path-code">${s}</code></div>
      `}const y=n.autonomousProposals?.length??0;l.innerHTML=`
      <div class="inspector-subhead">Active GroupSessions (${n.groupSessions.length}) · Proposals (${y})</div>
      <div class="inspector-presence-list" data-testid="inspector-group-sessions">
        ${n.groupSessions.length>0?n.groupSessions.map(s=>`<div class="inspector-kv"><span>${s.destinationLabel} (${s.participants.length}/${s.maxSize}, ${s.state}):</span><code>${s.participants.map(i=>i.npcId).join(", ")}</code></div>`).join(""):'<span class="muted">No active group hangouts right now</span>'}
      </div>
      <div class="inspector-subhead">peopleHere("reservoir.lil-jays")</div>
      <div class="inspector-presence-list">
        ${r.length>0?r.map(s=>`<button type="button" class="presence-chip" data-npc-id="${s.characterId}">${s.displayName} (${s.activity})</button>`).join(""):`<span class="muted">No NPCs currently anchored at Lil Jay's</span>`}
      </div>
    `,l.querySelectorAll("[data-npc-id]").forEach(s=>{s.onclick=()=>{const i=s.dataset.npcId;i&&(o=i,g(i),c="",p())}});const f=n.recentDecisions.slice(-8).reverse();h.innerHTML=f.map(s=>`<li><span class="log-time">D${s.day} ${x(s.minuteOfDay)}</span> <strong>${s.npcId}</strong>: ${s.detail}</li>`).join("")};return p(),{update:p,setSelectedNpc(n){o=n,c="",p()},destroy(){t.remove()}}}export{C as mountDevInspector};
