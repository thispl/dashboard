import { defineStore } from 'pinia';

export const useFilterStore = defineStore('filter', {
  state: () => ({
    year: 2025,
    month: "January",
    site: 'PS10',
    project: 'EWRC',
    projectConfigs: {},
    liveData: {},
    hasLiveData: false,
    isLiveLoading: false,
  }),

  actions: {
    setProjectConfigs(configs) {
      this.projectConfigs = configs || {};
    },

    setFilters({ year, month, site, project }) {
      this.year = year;
      this.month = month;
      this.site = site;
      if (project !== undefined) this.project = project;
      this.fetchLiveData();
    },

    async fetchLiveData() {
      this.isLiveLoading = true;
      this.liveData = {};
      this.hasLiveData = false;
      try {
        const url = `/api/method/dashboard.api.get_live_dashboard_data?site=${encodeURIComponent(
          this.site
        )}&month=${encodeURIComponent(this.month)}&year=${encodeURIComponent(this.year)}`;
        const res = await fetch(url);
        const json = await res.json();

        const message = json.message || {};
        if (message.status === 'success' && message.data) {
          this.hasLiveData = true;
          this.liveData = message.data;
        } else {
          this.hasLiveData = false;
          this.liveData = {};
        }
      } catch (err) {
        console.error('Error fetching live dashboard data:', err);
        this.hasLiveData = false;
        this.liveData = {};
      } finally {
        this.isLiveLoading = false;
      }
    }
  },

  getters: {
    applyFilters: (state) => (datasets) => {
      const match = datasets.find(
        item =>
          item.meta.year === state.year &&
          item.meta.month === state.month &&
          item.meta.site === state.site
      );

      return match ? match.records : [];
    },

    // Live doctype data first; falls back per-dataset to the static JS data
    // when the API has nothing for the selected period or that dataset.
    getDataset: (state) => (key, datasets) => {
      const live = state.liveData[key];
      if (live && live.length) {
        return live;
      }
      const match = (datasets || []).find(
        item =>
          item.meta.year === state.year &&
          item.meta.month === state.month &&
          item.meta.site === state.site
      );
      return match ? match.records : [];
    }
  }
});
