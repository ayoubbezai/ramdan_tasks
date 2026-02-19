'use client'
// @ts-nocheck
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const COLUMNS = [
  { id:"today", label:"Today", accent:"#f43f5e" },
  { id:"backlog", label:"Backlog", accent:"#6366f1" },
  { id:"inprogress", label:"In Progress", accent:"#f59e0b" },
  { id:"review", label:"Review / Test", accent:"#06b6d4" },
  { id:"done", label:"Done", accent:"#10b981" },
];

const CAT_CLR = {
  "Dev":       { bg:"#1a2540", ring:"#6366f1", text:"#a5b4fc" },
  "Design/UX": { bg:"#2a1535", ring:"#ec4899", text:"#f9a8d4" },
  "Content":   { bg:"#0f2a1a", ring:"#10b981", text:"#6ee7b7" },
  "Marketing": { bg:"#2a1508", ring:"#f97316", text:"#fdba74" },
};

const PRI_CLR = {
  "High":   { bg:"#350a0a", text:"#fca5a5", dot:"#ef4444" },
  "Medium": { bg:"#351a05", text:"#fdba74", dot:"#f97316" },
  "Low":    { bg:"#082a14", text:"#6ee7b7", dot:"#10b981" },
};

export default function StatsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('/api/tasks');
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{minHeight:"100vh",background:"#050a10",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"}}>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:40,marginBottom:10}}>📊</div>
          <div>Loading statistics...</div>
        </div>
      </div>
    );
  }

  const tasks = data.tasks || [];
  const categories = data.meta?.categories || ["Dev","Design/UX","Content","Marketing"];
  const priorities = data.meta?.priorities || ["High","Medium","Low"];

  // Overall stats
  const total = tasks.length;
  const today = tasks.filter(t=>t.column==="today").length;
  const done = tasks.filter(t=>t.column==="done").length;
  const inProgress = tasks.filter(t=>t.column==="inprogress").length;
  const review = tasks.filter(t=>t.column==="review").length;
  const backlog = tasks.filter(t=>t.column==="backlog").length;
  const completionRate = total ? Math.round((done/total)*100) : 0;

  // Subtasks stats
  const allSubtasks = tasks.reduce((acc,t)=>acc+(t.subtasks?.length||0),0);
  const doneSubtasks = tasks.reduce((acc,t)=>acc+(t.subtasks?.filter(s=>s.done).length||0),0);
  const subtaskRate = allSubtasks ? Math.round((doneSubtasks/allSubtasks)*100) : 0;

  // Category breakdown
  const catStats = categories.map(cat => {
    const catTasks = tasks.filter(t=>t.category===cat);
    const catDone = catTasks.filter(t=>t.column==="done").length;
    return {
      name: cat,
      total: catTasks.length,
      done: catDone,
      inProgress: catTasks.filter(t=>t.column==="inprogress").length,
      review: catTasks.filter(t=>t.column==="review").length,
      backlog: catTasks.filter(t=>t.column==="backlog").length,
      rate: catTasks.length ? Math.round((catDone/catTasks.length)*100) : 0
    };
  });

  // Priority breakdown
  const priStats = priorities.map(pri => {
    const priTasks = tasks.filter(t=>t.priority===pri);
    const priDone = priTasks.filter(t=>t.column==="done").length;
    return {
      name: pri,
      total: priTasks.length,
      done: priDone,
      rate: priTasks.length ? Math.round((priDone/priTasks.length)*100) : 0
    };
  });

  // Column distribution
  const colStats = COLUMNS.map(col => ({
    ...col,
    count: tasks.filter(t=>t.column===col.id).length,
    percentage: total ? Math.round((tasks.filter(t=>t.column===col.id).length/total)*100) : 0
  }));

  // Overdue tasks
  const now = new Date();
  const overdueTasks = tasks.filter(t=>t.due && t.column!=="done" && new Date(t.due)<now);

  // Label usage
  const labelCount: Record<string, number> = {};
  tasks.forEach(t=>{
    (t.labels||[]).forEach(l=>{
      labelCount[l] = (labelCount[l]||0) + 1;
    });
  });
  const topLabels = Object.entries(labelCount)
    .sort((a,b)=>(b[1] as number)-(a[1] as number))
    .slice(0,10)
    .map(([label,count])=>({label,count: count as number}));

  return (
    <div style={{minHeight:"100vh",background:"#050a10",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#e2e8f0"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        *{box-sizing:border-box;} ::selection{background:#6366f133;}
        ::-webkit-scrollbar{width:4px;height:4px;} ::-webkit-scrollbar-track{background:#050a10;} ::-webkit-scrollbar-thumb{background:#1e2d40;border-radius:99px;}
      `}</style>

      {/* Header */}
      <header style={{height:52,borderBottom:"1px solid #0a1020",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",position:"sticky",top:0,zIndex:200,background:"#050a10cc",backdropFilter:"blur(20px)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:30,height:30,borderRadius:8,overflow:"hidden",flexShrink:0}}>
            <Image src="/simple_logo_255.png" alt="dentdz" width={30} height={30} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
          <div style={{lineHeight:1.1}}>
            <div style={{fontFamily:"'Space Mono',monospace",fontWeight:700,fontSize:13,color:"#dde8f5",letterSpacing:"-0.02em"}}>dentdz</div>
            <div style={{fontSize:9,color:"#1e3050",fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase"}}>statistics & analytics</div>
          </div>
        </div>
        <Link href="/" style={{background:"#111827",color:"#94a3b8",border:"1px solid #1e2d40",borderRadius:8,padding:"7px 16px",fontSize:12,fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",gap:6}}>
          ← Back to Board
        </Link>
      </header>

      <div style={{padding:"24px 20px",maxWidth:1400,margin:"0 auto"}}>
        
        {/* Overview Cards */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24}}>
          <StatCard title="Total Tasks" value={total} icon="📋" color="#6366f1" subtitle=""/>
          <StatCard title="Today" value={today} icon="🎯" color="#f43f5e" subtitle=""/>
          <StatCard title="Completed" value={done} subtitle={`${completionRate}% done`} icon="✅" color="#10b981"/>
          <StatCard title="In Progress" value={inProgress} icon="⚡" color="#f59e0b" subtitle=""/>
          <StatCard title="In Review" value={review} icon="👀" color="#06b6d4" subtitle=""/>
          <StatCard title="Backlog" value={backlog} icon="📦" color="#64748b" subtitle=""/>
          <StatCard title="Overdue" value={overdueTasks.length} icon="⚠️" color="#ef4444" subtitle=""/>
        </div>

        {/* Progress Bars */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:14,marginBottom:24}}>
          <ProgressCard title="Overall Progress" current={done} total={total} color="#10b981"/>
          <ProgressCard title="Subtasks Progress" current={doneSubtasks} total={allSubtasks} color="#6366f1"/>
        </div>

        {/* Column Distribution */}
        <Section title="📊 Workflow Distribution">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:14}}>
            {colStats.map(col=>(
              <div key={col.id} style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:12,padding:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:col.accent,boxShadow:`0 0 10px ${col.accent}`}}/>
                  <span style={{fontSize:13,fontWeight:700,color:"#c4d3e8"}}>{col.label}</span>
                </div>
                <div style={{fontSize:32,fontWeight:800,color:col.accent,marginBottom:8}}>{col.count}</div>
                <div style={{fontSize:11,color:"#334155",marginBottom:10}}>{col.percentage}% of all tasks</div>
                <div style={{height:4,borderRadius:99,background:"#111d30",overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${col.percentage}%`,background:col.accent,borderRadius:99}}/>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Category Breakdown */}
        <Section title="🎯 Progress by Category">
          <div style={{display:"grid",gap:12}}>
            {catStats.map(cat=>{
              const colors = CAT_CLR[cat.name] || CAT_CLR.Dev;
              return (
                <div key={cat.name} style={{background:"#0b1120",border:"1px solid #1e2d40",borderLeft:`3px solid ${colors.ring}`,borderRadius:10,padding:16}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                    <div>
                      <div style={{fontSize:14,fontWeight:700,color:"#c4d3e8",marginBottom:4}}>{cat.name}</div>
                      <div style={{fontSize:11,color:"#334155"}}>{cat.done} of {cat.total} tasks completed</div>
                    </div>
                    <div style={{fontSize:24,fontWeight:800,color:colors.ring}}>{cat.rate}%</div>
                  </div>
                  <div style={{height:6,borderRadius:99,background:"#111d30",overflow:"hidden",marginBottom:10}}>
                    <div style={{height:"100%",width:`${cat.rate}%`,background:colors.ring,borderRadius:99}}/>
                  </div>
                  <div style={{display:"flex",gap:12,fontSize:11}}>
                    <span style={{color:"#f59e0b"}}>⚡ {cat.inProgress} in progress</span>
                    <span style={{color:"#06b6d4"}}>👀 {cat.review} in review</span>
                    <span style={{color:"#64748b"}}>📦 {cat.backlog} backlog</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Priority Breakdown */}
        <Section title="🔥 Progress by Priority">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:14}}>
            {priStats.map(pri=>{
              const colors = PRI_CLR[pri.name] || PRI_CLR.Medium;
              return (
                <div key={pri.name} style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:12,padding:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:colors.dot}}/>
                    <span style={{fontSize:13,fontWeight:700,color:"#c4d3e8"}}>{pri.name} Priority</span>
                  </div>
                  <div style={{fontSize:28,fontWeight:800,color:colors.dot,marginBottom:8}}>{pri.done}/{pri.total}</div>
                  <div style={{fontSize:11,color:"#334155",marginBottom:10}}>{pri.rate}% completed</div>
                  <div style={{height:4,borderRadius:99,background:"#111d30",overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${pri.rate}%`,background:colors.dot,borderRadius:99}}/>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Top Labels */}
        {topLabels.length > 0 && (
          <Section title="🏷️ Most Used Labels">
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:10}}>
              {topLabels.map(({label,count})=>(
                <div key={label} style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:10,padding:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:12,fontWeight:600,color:"#94a3b8"}}>{label}</span>
                  <span style={{fontSize:14,fontWeight:800,color:"#6366f1"}}>{count}</span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Overdue Tasks */}
        {overdueTasks.length > 0 && (
          <Section title="⚠️ Overdue Tasks">
            <div style={{display:"grid",gap:10}}>
              {overdueTasks.map(task=>(
                <div key={task.id} style={{background:"#0b1120",border:"1px solid #1e2d40",borderLeft:"3px solid #ef4444",borderRadius:10,padding:14}}>
                  <div style={{fontSize:13,fontWeight:600,color:"#c4d3e8",marginBottom:6}}>{task.title}</div>
                  <div style={{display:"flex",gap:10,fontSize:11,color:"#334155"}}>
                    <span>📅 Due: {new Date(task.due).toLocaleDateString()}</span>
                    <span>📂 {task.category}</span>
                    <span>🔥 {task.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

      </div>
    </div>
  );
}

function StatCard({title,value,subtitle,icon,color}: {title:string,value:number,subtitle?:string,icon:string,color:string}) {
  return (
    <div style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:12,padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <div style={{fontSize:11,color:"#334155",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em"}}>{title}</div>
        <div style={{fontSize:20}}>{icon}</div>
      </div>
      <div style={{fontSize:32,fontWeight:800,color,marginBottom:4}}>{value}</div>
      {subtitle && <div style={{fontSize:11,color:"#334155"}}>{subtitle}</div>}
    </div>
  );
}

function ProgressCard({title,current,total,color}: {title:string,current:number,total:number,color:string}) {
  const percentage = total > 0 ? Math.round((current/total)*100) : 0;
  return (
    <div style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:12,padding:16}}>
      <div style={{fontSize:11,color:"#334155",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:10}}>{title}</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:10}}>
        <div style={{fontSize:24,fontWeight:800,color}}>{current}/{total}</div>
        <div style={{fontSize:20,fontWeight:800,color}}>{percentage}%</div>
      </div>
      <div style={{height:8,borderRadius:99,background:"#111d30",overflow:"hidden"}}>
        <div style={{height:"100%",width:`${percentage}%`,background:color,borderRadius:99,transition:"width .4s"}}/>
      </div>
    </div>
  );
}

function Section({title,children}: {title:string,children:React.ReactNode}) {
  return (
    <div style={{marginBottom:32}}>
      <h2 style={{fontSize:16,fontWeight:800,color:"#c4d3e8",marginBottom:16,letterSpacing:"-0.02em"}}>{title}</h2>
      {children}
    </div>
  );
}
