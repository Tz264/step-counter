export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      daily_steps: {
        Row: {
          id: string
          user_id: string
          date: string
          step_count: number
          target_goal: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date?: string
          step_count?: number
          target_goal?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          step_count?: number
          target_goal?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type DailyStep = Database['public']['Tables']['daily_steps']['Row']
export type DailyStepInsert = Database['public']['Tables']['daily_steps']['Insert']
export type DailyStepUpdate = Database['public']['Tables']['daily_steps']['Update']
