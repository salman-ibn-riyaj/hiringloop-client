import { serverFetch } from "../core/server";

export const getJobs = async(company, status='active')=>{
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs?company=${company}&status=${status}`);
    return res.json();
}

export const getAllJobs = async()=>{
    return serverFetch(`/api/jobs`);
   
}

export const getJobById = async(id)=>{
    return serverFetch(`/api/jobs/${id}`);
}