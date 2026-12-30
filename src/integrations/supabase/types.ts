export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      about_section: {
        Row: {
          heading: string
          id: number
          lead: string
          paragraphs: string[]
        }
        ComputedFields: never
        Insert: {
          heading?: string
          id?: number
          lead?: string
          paragraphs?: string[]
        }
        Update: {
          heading?: string
          id?: number
          lead?: string
          paragraphs?: string[]
        }
        Relationships: []
      }
      certifications: {
        Row: {
          credential_id: string | null
          id: string
          issued: string
          issuer: string
          name: string
          sort_order: number
          verify_url: string | null
        }
        ComputedFields: never
        Insert: {
          credential_id?: string | null
          id?: string
          issued?: string
          issuer?: string
          name?: string
          sort_order?: number
          verify_url?: string | null
        }
        Update: {
          credential_id?: string | null
          id?: string
          issued?: string
          issuer?: string
          name?: string
          sort_order?: number
          verify_url?: string | null
        }
        Relationships: []
      }
      contact_links: {
        Row: {
          handle: string
          href: string
          icon: string
          id: string
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          handle?: string
          href?: string
          icon?: string
          id?: string
          label?: string
          sort_order?: number
        }
        Update: {
          handle?: string
          href?: string
          icon?: string
          id?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      contact_settings: {
        Row: {
          description: string
          email: string
          heading: string
          id: number
          lead: string
          placeholder_note: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string
          email?: string
          heading?: string
          id?: number
          lead?: string
          placeholder_note?: string | null
        }
        Update: {
          description?: string
          email?: string
          heading?: string
          id?: number
          lead?: string
          placeholder_note?: string | null
        }
        Relationships: []
      }
      experiences: {
        Row: {
          company: string
          highlights: string[]
          id: string
          location: string
          period: string
          placeholder_note: string | null
          role: string
          sort_order: number
          summary: string
        }
        ComputedFields: never
        Insert: {
          company?: string
          highlights?: string[]
          id?: string
          location?: string
          period?: string
          placeholder_note?: string | null
          role?: string
          sort_order?: number
          summary?: string
        }
        Update: {
          company?: string
          highlights?: string[]
          id?: string
          location?: string
          period?: string
          placeholder_note?: string | null
          role?: string
          sort_order?: number
          summary?: string
        }
        Relationships: []
      }
      focus_areas: {
        Row: {
          description: string
          id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          id?: string
          sort_order?: number
          title?: string
        }
        Update: {
          description?: string
          id?: string
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      nav_links: {
        Row: {
          id: string
          label: string
          sort_order: number
          target_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          label?: string
          sort_order?: number
          target_id?: string
        }
        Update: {
          id?: string
          label?: string
          sort_order?: number
          target_id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          description: string
          id: string
          image_url: string | null
          is_placeholder: boolean
          repo_url: string
          sort_order: number
          technologies: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          id?: string
          image_url?: string | null
          is_placeholder?: boolean
          repo_url?: string
          sort_order?: number
          technologies?: string[]
          title?: string
        }
        Update: {
          description?: string
          id?: string
          image_url?: string | null
          is_placeholder?: boolean
          repo_url?: string
          sort_order?: number
          technologies?: string[]
          title?: string
        }
        Relationships: []
      }
      site_profile: {
        Row: {
          availability: string
          id: number
          initials: string
          intro: string
          location: string
          name: string
          tagline: string
          title: string
        }
        ComputedFields: never
        Insert: {
          availability?: string
          id?: number
          initials?: string
          intro?: string
          location?: string
          name?: string
          tagline?: string
          title?: string
        }
        Update: {
          availability?: string
          id?: number
          initials?: string
          intro?: string
          location?: string
          name?: string
          tagline?: string
          title?: string
        }
        Relationships: []
      }
      skill_groups: {
        Row: {
          category: string
          icon: string
          id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          icon?: string
          id?: string
          sort_order?: number
        }
        Update: {
          category?: string
          icon?: string
          id?: string
          sort_order?: number
        }
        Relationships: []
      }
      skills: {
        Row: {
          group_id: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          name?: string
          sort_order?: number
        }
        Update: {
          group_id?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "skills_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "skill_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
