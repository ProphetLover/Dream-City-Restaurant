window.DreamAuth = {
  async login(email, password) {
    const { data, error } = await window.DreamSupabase.getClient().auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },
  async logout() {
    await window.DreamSupabase.getClient().auth.signOut();
  },
  async getSession() {
    const { data, error } = await window.DreamSupabase.getClient().auth.getSession();
    if (error) return null;
    return data.session;
  },
  async isAuthenticated() {
    const session = await this.getSession();
    return !!session;
  }
};