"use client";
import {recipes, type RecipeId} from "@/lib/experience-recipes";
import {palettes} from "@/lib/design-tokens";
export function ExperienceRecipes({onApply}:{onApply:(id:RecipeId)=>void}){
 return <div className="recipe-grid">{recipes.map(r=><button key={r.id} type="button" className="recipe-choice" onClick={()=>onApply(r.id)} aria-label={"Áp dụng bộ thiết kế "+r.name}><span className="recipe-colors">{[palettes[r.theme].paper,palettes[r.theme].scene,palettes[r.theme].primary,palettes[r.theme].accent].map((c,i)=><i style={{background:c}} key={i}/>)}</span><strong>{r.name}</strong><small>{r.description}</small></button>)}</div>
}
