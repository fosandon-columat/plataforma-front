export type CubeState =
  | "empty"        
  | "maintenance"  
  | "reserved"     
  | "delivered"    
  | "blocked"     
  | "waiting"      
  | "screen";      


export type CubeSize = "x1y1" | "x1y2" | "x1y3" | "x1y4" | "x1y5" | "x1y7";


export interface CubeDto {
  id: string;                 
  size: CubeSize;             
  state: CubeState;           
  temp?: number | null;      
  articleId?: string | null;  
  column: number;             
  row: number;                
}

export interface LockerDto {
  id: string;
  name?: string;
  columns: number; 
  rows: number;   
  cubes: CubeDto[];
}
