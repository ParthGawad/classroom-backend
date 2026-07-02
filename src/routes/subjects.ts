import { ilike, or , and, getTableColumns, sql, eq, desc} from "drizzle-orm";
import express from "express";
import { departments, subjects } from "../db/schema/app.js";
import { db } from "../db/index.js";

const router = express.Router()

router.get('/', async(req,res)=>{
    try{
        const {search, department, page = 1, limit = 10} = req.query;

        // const currentPage = Math.max(1, +page)
        // const limitPerPage = Math.max(1, +limit)
        
        const currentPage = Math.max(1, parseInt(page as string) || 1);
        const limitPerPage = Math.min(Math.max(1, parseInt(limit as string) || 10), 100);

        const offset = (currentPage - 1) * limitPerPage
        const filterConditions = []

        // if search query exists, filter by subject name or subject code
        if (search) {
            filterConditions.push(
                or(
                    ilike(subjects.name, `%${search}%`),
                    ilike(subjects.code, `%${search}%`)
                )
            )
        }

        //It blocks any sql injects & if deparment filter exists, it matches department name
        if (department) {
            const deptPattern = `%${String(department).replace(/[%_]/g,'\\$&')}%`;
            filterConditions.push(ilike(departments.name, deptPattern));
        }

        // combine all filters using AND if any exist
        const whereClause = filterConditions.length > 0 ? and(...filterConditions) : undefined;

        const constResult = await db
            .select({ count : sql<number>`count(*)`})
            .from(subjects)
            .leftJoin(departments, eq(subjects.departmentId, departments.id))
            .where(whereClause);
        

        const totalCount = constResult[0]?.count ?? 0;

        const subjectsList = await db 
            .select({
                ...getTableColumns(subjects),
                department : {...getTableColumns(departments)}

            }).from(subjects).leftJoin(departments,eq(subjects.departmentId, departments.id))
            .where(whereClause)
            .orderBy(desc(subjects.createdAt))
            .limit(limitPerPage)
            .offset(offset)


        res.status(200).json({
            data : subjectsList,
            pagination : {
                page : currentPage,
                limit : limitPerPage,
                total : totalCount,
                totalPages : Math.ceil(totalCount / limitPerPage)
            }
        })

    } catch (error) { 
        console.error(`Get /subjects error : ${error}`);
        res.status(500).json({error : 'Failed to get subjects'});
    }
})

export default router