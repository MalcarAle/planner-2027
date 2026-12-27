const DB = {
  client: null,
  start() {
    if (!SUPABASE_URL.startsWith('https://') || SUPABASE_URL.includes('SEU-PROJETO') || SUPABASE_PUBLIC_KEY.includes('COLE_AQUI')) throw new Error('Configure js/config.js com a URL e a chave pública do Supabase.');
    if (!window.supabase) throw new Error('A biblioteca Supabase não carregou.');
    this.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}});
    return this.client;
  },
  async session() { const {data,error}=await this.client.auth.getSession(); if(error)throw error; return data.session; },
  async login(email,password) {const {error}=await this.client.auth.signInWithPassword({email,password}); if(error)throw error;},
  async register(email,password) {const {data,error}=await this.client.auth.signUp({email,password,options:{emailRedirectTo:location.href.split('#')[0]}}); if(error)throw error; return data;},
  async logout() {const {error}=await this.client.auth.signOut(); if(error)throw error;},
  async userId() {const {data,error}=await this.client.auth.getUser(); if(error)throw error; if(!data.user)throw new Error('Faça login novamente.'); return data.user.id;},
  async load() {const id=await this.userId();const {data,error}=await this.client.from('planner_data').select('chave,valor').eq('user_id',id);if(error)throw error;return Object.fromEntries(data.map(r=>[r.chave,r.valor]));},
  async save(values) {const id=await this.userId();const rows=Object.entries(values).map(([chave,valor])=>({user_id:id,chave,valor}));if(!rows.length)return;const {error}=await this.client.from('planner_data').upsert(rows,{onConflict:'user_id,chave'});if(error)throw error;},
  async clear() {const id=await this.userId();const {error}=await this.client.from('planner_data').delete().eq('user_id',id);if(error)throw error;}
};
