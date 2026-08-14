window.DreamDB = {
  async getMenu(defaultData) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (!configured || !supabase) return defaultData;
    try {
      const { data, error } = await supabase.from('menu_items').select('*').order('created_at', { ascending: false });
      if (error || !data || data.length === 0) return defaultData;
      return data.map(item => ({
        id: item.id,
        nameAr: item.name_ar,
        nameEn: item.name_en,
        price: Number(item.price),
        category: item.category,
        badge: item.badge || '',
        descAr: item.desc_ar || '',
        descEn: item.desc_en || '',
        img: item.img_url || ''
      }));
    } catch (err) {
      console.error('getMenu error:', err);
      return defaultData;
    }
  },
  async syncCategories(categoriesArray) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (!configured || !supabase || !categoriesArray) return;
    try {
      const rows = categoriesArray.map(c => ({
        id: c.id,
        slug: c.id,
        name_ar: c.arName,
        name_en: c.enName
      }));
      const { error } = await supabase.from('categories').upsert(rows, { onConflict: 'slug' });
      if (error) {
        console.error('Supabase syncCategories error:', error);
      }
    } catch (err) {
      console.error('syncCategories exception:', err);
    }
  },
  async saveMenuItem(item) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { data, error } = await supabase.from('menu_items').upsert({
        id: item.id,
        name_ar: item.nameAr,
        name_en: item.nameEn,
        price: item.price,
        category: item.category,
        badge: item.badge || null,
        desc_ar: item.descAr || null,
        desc_en: item.descEn || null,
        img_url: item.img || null
      });
      if (error) {
        console.error('Supabase saveMenuItem error:', error);
        if (error.code === '23503' || (error.message && error.message.includes('foreign key constraint'))) {
          throw new Error('Category is not configured in Supabase.');
        }
        throw error;
      }
      return data;
    }
  },
  async deleteMenuItem(id) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { error } = await supabase.from('menu_items').delete().eq('id', id);
      if (error) {
        console.error('Supabase deleteMenuItem error:', error);
        throw error;
      }
    }
  },
  async getOffers(defaultData) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (!configured || !supabase) return defaultData;
    try {
      const { data, error } = await supabase.from('offers').select('*').order('created_at', { ascending: false });
      if (error || !data || data.length === 0) return defaultData;
      return data.map(o => ({
        id: o.id,
        discount: o.discount,
        titleAr: o.title_ar,
        titleEn: o.title_en,
        subAr: o.sub_ar || '',
        subEn: o.sub_en || '',
        img: o.img_url || ''
      }));
    } catch (err) {
      console.error('getOffers error:', err);
      return defaultData;
    }
  },
  async saveOffer(offer) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { data, error } = await supabase.from('offers').upsert({
        id: offer.id,
        discount: offer.discount,
        title_ar: offer.titleAr,
        title_en: offer.titleEn,
        sub_ar: offer.subAr || null,
        sub_en: offer.subEn || null,
        img_url: offer.img || null
      });
      if (error) {
        console.error('Supabase saveOffer error:', error);
        throw error;
      }
      return data;
    }
  },
  async deleteOffer(id) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { error } = await supabase.from('offers').delete().eq('id', id);
      if (error) {
        console.error('Supabase deleteOffer error:', error);
        throw error;
      }
    }
  },
  async getGallery(defaultData) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (!configured || !supabase) return defaultData;
    try {
      const { data, error } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
      if (error || !data || data.length === 0) return defaultData;
      return data.map(g => ({
        id: g.id,
        src: g.src,
        captionAr: g.caption_ar || '',
        captionEn: g.caption_en || ''
      }));
    } catch (err) {
      console.error('getGallery error:', err);
      return defaultData;
    }
  },
  async saveGalleryItem(item) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { data, error } = await supabase.from('gallery').upsert({
        id: item.id,
        src: item.src,
        caption_ar: item.captionAr || null,
        caption_en: item.captionEn || null
      });
      if (error) {
        console.error('Supabase saveGalleryItem error:', error);
        throw error;
      }
      return data;
    }
  },
  async deleteGalleryItem(id) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { error } = await supabase.from('gallery').delete().eq('id', id);
      if (error) {
        console.error('Supabase deleteGalleryItem error:', error);
        throw error;
      }
    }
  },
  async getSetting(k, defaultValue) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (!configured || !supabase) return defaultValue;
    try {
      const { data, error } = await supabase.from('settings').select('value').eq('key', k).maybeSingle();
      if (error || !data) return defaultValue;
      return data.value;
    } catch (err) {
      return defaultValue;
    }
  },
  async saveSetting(k, v) {
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (configured && supabase) {
      const { data, error } = await supabase.from('settings').upsert({ key: k, value: v });
      if (error) {
        console.error('Supabase saveSetting error:', error);
        throw error;
      }
      return data;
    }
  },
  async uploadImage(file, bucket = 'restaurant-media') {
    if (!file) return null;
    const supabase = window.DreamSupabase && window.DreamSupabase.getClient && window.DreamSupabase.getClient();
    const configured = window.DreamSupabase && window.DreamSupabase.isConfigured && window.DreamSupabase.isConfigured();
    if (!configured || !supabase) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target.result);
        reader.readAsDataURL(file);
      });
    }
    try {
      const fileExt = file.name ? file.name.split('.').pop() : 'png';
      const fileName = Date.now() + '-' + Math.random().toString(36).substring(2, 9) + '.' + fileExt;
      const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });
      if (error) throw error;
      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(fileName);
      return publicUrlData.publicUrl;
    } catch (err) {
      console.error('Supabase uploadImage error:', err);
      throw err;
    }
  } };