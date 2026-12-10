import { query } from "./_generated/server";

// Similar to defining query. 
// and also the endpoint
export const get = query({
  args: {},
  handler: async (ctx) => {
    // This is what the backend query run and collect all the row 
    // the query() inside the params is the table name 
    // return await ctx.db.query("tasks").collect();
  },
});