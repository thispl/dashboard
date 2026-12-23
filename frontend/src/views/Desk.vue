<template>
  <div class="h-[calc(100vh-40px)] flex flex-col overflow-hidden">
    <!-- Header Section -->
    <div class="bg-white p-5 flex-shrink-0">
      <div class="flex flex-row w-full items-center">
        <img src="../assets/icons/ACGC LOGO FULL NAME.png" class="h-10 mt-4" />
        <div class="w-full">
          <h1 class="font-semibold text-[23px] ml-[20px] mt-[5px] w-full text-center">
            Monthly Progress Observation and Analysis - {{ this.selectedMonth }} {{ this.selectedYear }}
          </h1>
          <h2 class="font-semibold text-xl ml-[20px] mt-[5px] w-full text-center opacity-50">
            {{ this.selectedSiteDescription }}
          </h2>
        </div>
      </div>

      <!-- Filter Section -->
      <div class="flex justify-end items-center flex-wrap gap-3 mt-3">
        <!-- Date -->
        <!-- <input type="date" value="2025-11-12" class="border border-gray-300 rounded-md px-3 py-1 text-sm"></input>
        <input type="date" value="2025-11-12" class="border border-gray-300 rounded-md px-3 py-1 text-sm"></input> -->

        <!-- Auto Switch Tabs -->
        <div class="relative group inline-flex items-center">
          <button @click="isAutoRotateStopped = !isAutoRotateStopped">
            <svg
              class="h-8 w-8 text-[#dbdbdb] hover:opacity-75"
              :class="{ 'text-[#fba800]': isAutoRotateStopped === false }"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" />
              <path
                d="M9.828 9.172a4 4 0 1 0 0 5.656 a10 10 0 0 0 2.172 -2.828a10 10 0 0 1 2.172 -2.828 a4 4 0 1 1 0 5.656a10 10 0 0 1 -2.172 -2.828a10 10 0 0 0 -2.172 -2.828"
              />
            </svg>
          </button>

          <div
            class="absolute w-[148px] -m-12 mt-2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none"
          >
            {{ isAutoRotateStopped ? 'Start auto switch tabs' : 'Stop auto switch tabs' }}
          </div>
        </div>
        <!-- Month -->
        <select
          v-model="selectedMonth"
          class="filter-select border border-gray-300 rounded-md px-2 py-1 text-sm"
        >
          <option value="" disabled>Select an Month</option>
          <option v-for="month in months" :key="month.id" :value="month.name">
            {{ month.name }}
          </option>
        </select>

        <!-- Year -->
        <select
          v-model="selectedYear"
          class="filter-select border border-gray-300 rounded-md px-2 py-1 text-sm"
        >
          <option value="" disabled>Select an Year</option>
          <option v-for="year in years" :key="year.id" :value="year.name">
            {{ year.name }}
          </option>
        </select>

        <!-- Project -->
        <select
          v-model="selectedProject"
          @change="onProjectChange"
          :disabled="projectLocked"
          class="filter-select border border-gray-300 rounded-md px-2 py-1 text-sm"
          :class="{ 'appearance-none cursor-default': projectLocked }"
        >
          <option value="" disabled>Select a Project</option>
          <option v-for="project in projects" :key="project" :value="project">
            {{ project }}
          </option>
        </select>

        <!-- Site -->
        <select
          v-model="selectedSite"
          @change="onSiteChange"
          class="filter-select site-select border border-gray-300 rounded-md px-2 py-1 text-sm"
        >
          <option value="" disabled>Select an Site</option>
          <option v-for="site in filteredSites" :key="site.id" :value="site.name">
            {{ site.name }}
          </option>
        </select>

        <!-- Employee -->
        <!-- <select v-model="selectedEmployee" class="border border-gray-300 rounded-md px-3 py-1 text-sm w-20">
          <option value="" disabled>Select an employee</option>
          <option
              v-for="employee in employees" :key="employee.id" :value="employee.name"
          >
              {{ employee.name }}
          </option>
        </select> -->

        <button
          type="button"
          @click="applyFilter()"
          class="bg-black text-white rounded-md px-5 py-1.5 text-sm"
        >
          Filter
        </button>
      </div>
    </div>
    <!-- Tabs Section -->
    <div class="grid grid-cols-12 gap-5 mt-5 flex-1 min-h-0" :key="gridKey">
      <div class="bg-white col-span-3 p-5 h-[45vh] overflow-y-auto">
        <h1 class="text-gray-400 font-medium">Departments</h1>
        <div>
          <!-- Management Button -->
          <router-link
            to="/management"
            @click="activeDepartment='management'"
            class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
            active-class="!border-2 !border-[#fba800] bg-[#fefdec]"
          >
            Management & Overview
            <span class="ml-auto flex items-center">
              <svg
                class="h-4 w-4 text-gray-500"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" />
                <polyline points="7 7 12 12 7 17" />
                <polyline points="13 7 18 12 13 17" />
              </svg>
            </span>
          </router-link>
          <!-- Maintenance Button -->
          <router-link
            to="/maintenance"
            @click="activeDepartment='maintenance'"
            class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
            active-class="!border-2 !border-[#fba800] bg-[#fefdec]"
          >
            Maintenance
            <span class="ml-auto flex items-center">
              <svg
                class="h-4 w-4 text-gray-500"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" />
                <polyline points="7 7 12 12 7 17" />
                <polyline points="13 7 18 12 13 17" />
              </svg>
            </span>
          </router-link>
          <!-- HR Button -->
          <router-link
            to="/hr"
            @click="activeDepartment='hr'"
            class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
            active-class="!border-2 !border-[#fba800] bg-[#fefdec]"
          >
            HR
            <span class="ml-auto flex items-center">
              <svg
                class="h-4 w-4 text-gray-500"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" />
                <polyline points="7 7 12 12 7 17" />
                <polyline points="13 7 18 12 13 17" />
              </svg>
            </span>
          </router-link>
          <!-- Safety, health & Environment Button -->
          <router-link
            to="/safety"
            @click="activeDepartment='safety'"
            class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
            active-class="!border-2 !border-[#fba800] bg-[#fefdec]"
          >
            Safety, health & Environment
            <span class="ml-auto flex items-center">
              <svg
                class="h-4 w-4 text-gray-500"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" />
                <polyline points="7 7 12 12 7 17" />
                <polyline points="13 7 18 12 13 17" />
              </svg>
            </span>
          </router-link>

          <!-- Warehouse & Procurement Button -->
          <!-- <router-link to="/warehouse" @click="activeDepartment='warehouse'" class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
              active-class="!border-2 !border-[#fba800] bg-[#fefdec]">
                  Warehouse & Procurement
                  <span class="ml-auto flex items-center">
                      <svg class="h-4 w-4 text-gray-500" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" />
                          <polyline points="7 7 12 12 7 17" />
                          <polyline points="13 7 18 12 13 17" />
                      </svg>
                  </span>
              </router-link> -->

          <!-- Customer SLA Button -->
          <!-- <router-link to="/customer-sla" @click="activeDepartment='customer'" class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
              active-class="!border-2 !border-[#fba800] bg-[#fefdec]">
                  Customer SLA
                  <span class="ml-auto flex items-center">
                      <svg class="h-4 w-4 text-gray-500" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" />
                          <polyline points="7 7 12 12 7 17" />
                          <polyline points="13 7 18 12 13 17" />
                      </svg>
                  </span>
              </router-link> -->

          <!-- Operations Button -->
          <router-link
            v-if="showOperations"
            to="/operations"
            @click="activeDepartment='operations'"
            class="flex font-semibold px-3 py-1 mt-3 w-full border border-gray-300 text-left rounded-md transition-all duration-300 ease-in-out"
            active-class="!border-2 !border-[#fba800] bg-[#fefdec]"
          >
            Operations
            <span class="ml-auto flex items-center">
              <svg
                class="h-4 w-4 text-gray-500"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" />
                <polyline points="7 7 12 12 7 17" />
                <polyline points="13 7 18 12 13 17" />
              </svg>
            </span>
          </router-link>
        </div>
      </div>
      <div id="content-container" class="col-span-9 h-full overflow-y-auto overflow-x-hidden">
        <router-view
          :isAutoRotateStopped="isAutoRotateStopped"
          @child-cycle-complete="handleChildCycleComplete"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { useFilterStore } from '@/stores/filterStore';
import { useFilterOrgChartStore } from '@/stores/filterOrgChartStore';

export default {


  data() {
    return {
      employees: [
        { id: 1, name: "Riyaz" },
        { id: 2, name: "Amar" },
      ],
      // Populated from /api/method/dashboard.api.get_sites, which already
      // filters to the projects the session user may see. Starts empty so a
      // project-scoped user never sees another project's sites.
      sites: [],

      months:[
        {id:1 , name:"January"},
        {id:2 , name:"February"},
        {id:3 , name:"March"},
        {id:4 , name:"April"},
        {id:5 , name:"May"},
        {id:6 , name:"June"},
        {id:7 , name:"July"},
        {id:8 , name:"August"},
        {id:9 , name:"September"},
        {id:10 , name:"October"},
        {id:11 , name:"November"},
        {id:12 , name:"December"},
      ],

      years:[

      {id:2021 , name:"2021"},
      {id:2022 , name:"2022"},
      {id:2023 , name:"2023"},
      {id:2024 , name:"2024"},
      {id:2025 , name:"2025"},
      {id:2026 , name:"2026"},
      {id:2027 , name:"2027"},
      {id:2028 , name:"2028"},
      {id:2029 , name:"2029"},
      {id:2030 , name:"2030"}

      ],



      userScope: { restricted: false, projects: [] },
      selectedEmployee: "Riyaz",
      selectedSite: "PS10",
      selectedProject: "EWRC",
      projects: ["EWRC", "SFA", "MRU", "TPDM"],
      selectedMonth: "",
      selectedYear: "",
      gridKey: 0,

      allDepartments: [
      { name: "management", route: "/management" },
      { name: "maintenance", route: "/maintenance" },
      { name: "hr", route: "/hr" },
      { name: "safety", route: "/safety" },
      { name: "operations", route: "/operations" }
    ],

    currentTabIndex: 0,
    isAutoRotateStopped: false,
    activeDepartment: "management",
    resumeTimeoutId: null,
    currentSiteIndex: 0,    
    };
  },
  computed: {
  selectedSiteDescription() {
    const site = this.sites.find(s => s.name === this.selectedSite);
    return site ? site.description : "";
  },
  filteredSites() {
    if (!this.selectedProject) return this.sites;
    return this.sites.filter(s => s.project === this.selectedProject);
  },
  projectLocked() {
    return !!this.userScope.restricted;
  },
  showOperations() {
    const store = useFilterStore();
    const config = store.projectConfigs[this.selectedProject];
    if (config) return !!config.show_operations;
    return this.selectedProject === 'EWRC';
  },
  departments() {
    if (this.showOperations) return this.allDepartments;
    return this.allDepartments.filter(d => d.name !== 'operations');
  }
},
  async created() {
    const now = new Date();
    now.setMonth(now.getMonth() - 1); // shows the previous month
    const currentMonthIndex = now.getMonth();
    const currentYearValue = now.getFullYear();

    this.selectedMonth = this.months[currentMonthIndex].name;
    this.selectedYear = currentYearValue.toString();
    await this.fetchProjectConfigs();
    await this.fetchUserScope();
    await this.fetchSites();
    this.applyFilter();
  },
  mounted() {
    // Hidden span used to measure the widest option text so each
    // filter <select> keeps a constant width that fits its content.
    this._selectSizer = document.createElement('span');
    this._selectSizer.style.cssText = 'position:fixed;top:-9999px;left:-9999px;visibility:hidden;white-space:nowrap;';
    document.body.appendChild(this._selectSizer);
    this.resizeFilterSelects();
  },
  updated() {
    this.resizeFilterSelects();
  },
  beforeUnmount() {
    if (this._selectSizer) this._selectSizer.remove();
  },

    methods: {

      resizeFilterSelects() {
        if (!this.$el || !this._selectSizer) return;
        this.$el.querySelectorAll('select.filter-select').forEach(sel => {
          let texts = [...sel.options].map(o => o.textContent);
          // Size the site field to the longest name across ALL sites so its
          // width stays constant when the project/site selection changes.
          if (sel.classList.contains('site-select')) {
            texts = texts.concat(this.sites.map(s => s.name));
          }
          this._selectSizer.style.font = getComputedStyle(sel).font;
          const max = texts.reduce((w, t) => {
            this._selectSizer.textContent = t;
            return Math.max(w, this._selectSizer.offsetWidth);
          }, 0);
          sel.style.width = `${max + 40}px`;
        });
      },

      async fetchProjectConfigs() {
        try {
          const res = await fetch('/api/method/dashboard.api.get_project_configs');
          const json = await res.json();
          const filterStore = useFilterStore();
          filterStore.setProjectConfigs(json.message || {});
          this.projectOrder = Object.keys(json.message || {});
        } catch (e) {
          console.error('Error fetching project configs:', e);
        }
      },

      async fetchUserScope() {
        try {
          const res = await fetch('/api/method/dashboard.api.get_user_scope');
          const json = await res.json();
          if (json.message) {
            this.userScope = json.message;
          }
        } catch (e) {
          console.error('Error fetching user scope:', e);
        }
      },

      async fetchSites() {
        try {
          const res = await fetch('/api/method/dashboard.api.get_sites');
          const json = await res.json();
          const sites = json.message || [];
          this.sites = sites.map(s => ({
            id: s.name,
            name: s.name,
            project: s.project,
            description: s.description || s.name
          }));
          if (this.userScope.restricted) {
            // A scoped user keeps their role's project list even when the
            // project has no sites yet -- never fall back to another
            // project's sites.
            this.projects = (this.userScope.projects || []).slice();
          } else {
            this.projects = [...new Set(sites.map(s => s.project).filter(Boolean))];
          }
          if (sites.length || this.userScope.restricted) {
            // Dropdown/rotation order: EWRC first, then SFA projects, then
            // the rest in the order returned by get_project_configs.
            const order = this.projectOrder || [];
            const projectRank = (p) => {
              if (p === "EWRC") return 0;
              if (p && p.startsWith("SFA")) return 1;
              const i = order.indexOf(p);
              return i === -1 ? 1000 : 2 + i;
            };
            this.projects.sort((a, b) => projectRank(a) - projectRank(b));
            const current = this.sites.find(s => s.name === this.selectedSite);
            if (current && current.project) {
              this.selectedProject = current.project;
            } else if (this.projects.length) {
              this.selectedProject = this.projects[0];
            }
            this.onProjectChange();
          }
        } catch (e) {
          console.error('Error fetching sites:', e);
        }
      },

      onProjectChange() {
        this.currentSiteIndex = 0;
        if (!this.filteredSites.find(s => s.name === this.selectedSite)) {
          this.selectedSite = this.filteredSites.length ? this.filteredSites[0].name : "";
        }
      },

      onSiteChange() {
        // A manual site pick becomes the rotation's new position and is
        // applied immediately, so the loop continues from this site.
        const index = this.filteredSites.findIndex(s => s.name === this.selectedSite);
        this.currentSiteIndex = index === -1 ? 0 : index;
        this.applyFilter();
      },

      applyFilter() {
      const filterStore = useFilterStore();

      const filterorgchartStore = useFilterOrgChartStore();

      filterStore.setFilters({
        year: Number(this.selectedYear),
        month: this.selectedMonth,
        site: this.selectedSite,
        project: this.selectedProject
      });

      filterorgchartStore.setFilters({
        site:this.selectedSite
      })

      if (!this.showOperations && this.$route.path === '/operations') {
        this.activeDepartment = 'management';
        this.currentTabIndex = 0;
        this.$router.push('/management');
      }

      this.gridKey++;

    },

    handleChildCycleComplete() {
      if (this.isAutoRotateStopped) return;

      // Advance relative to the department actually shown: the emit belongs
      // to the routed child, and manual sidebar navigation stays in step.
      const routeIndex = this.departments.findIndex(d => d.route === this.$route.path);
      this.currentTabIndex = routeIndex + 1; // route not found (-1) -> starts at 0

      // ✅ Parent cycle completed
      if (this.currentTabIndex >= this.departments.length) {
        this.currentTabIndex = 0;

        // 🔁 Change Site here; after the last site of a project, move on to
        // the next project's first site, wrapping around to the first project
        // once every project has been shown.
        const siteList = this.filteredSites;
        if (siteList.length) {
          // Resume from the site currently shown: a manual selection in the
          // dropdown becomes the new position (findIndex -1 -> start at 0).
          const currentIndex = siteList.findIndex(s => s.name === this.selectedSite);
          this.currentSiteIndex = currentIndex + 1;

          if (this.currentSiteIndex >= siteList.length) {
            this.currentSiteIndex = 0;

            if (this.projects.length) {
              const projectIndex = this.projects.indexOf(this.selectedProject);
              this.selectedProject =
                this.projects[(projectIndex + 1) % this.projects.length];

              // skip projects that have no sites
              let guard = 0;
              while (!this.filteredSites.length && guard < this.projects.length) {
                const i = this.projects.indexOf(this.selectedProject);
                this.selectedProject = this.projects[(i + 1) % this.projects.length];
                guard++;
              }
            }
          }

          this.selectedSite = this.filteredSites.length
            ? this.filteredSites[this.currentSiteIndex].name
            : "";

          // Apply filter after site change
          this.applyFilter();
        }
      }

      const current = this.departments[this.currentTabIndex];

      this.activeDepartment = current.name;
      this.$router.push(current.route);
    }



  }


};
</script>

<style scoped>
option {
  width: 10px;
}
</style>
