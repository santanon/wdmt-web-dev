import { Task } from "components/components/gantt-task-react-custom/src/index";
import car from "assets/icons/Car-type-6.png";
export function initTasks() {
    const currentDate = new Date();
    const tasks: Task[] = [
        {
            start: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
            ),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 2),
            startPlanDate: `${new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
            )}`,
            endPlanDate: `${new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                2
            )}`,
            name: "9กฬ7530 - กรุงเทพมหานคร",
            id: "ProjectSample",
            progress: 50,
            type: "timetask",
            hideChildren: false,
            displayOrder: 1,
            image: car
        },
        {
            start: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
            ),
            end: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                2,
                12,
                28
            ),
            startPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
            ).toString(),
            endPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                2,
                12,
                28
            ).toString(),
            name: "9กฬ7530 - กรุงเทพมหานคร",
            id: "Task 0",
            progress: 45,
            type: "timetask",
            project: "ProjectSample",
            displayOrder: 2,
            image: car
        },
        {
            start: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                2
            ),
            end: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                4,
                0,
                0
            ),
            startPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                2
            ).toString(),
            endPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                4,
                0,
                0
            ).toString(),
            name: "9กฬ7530 - กรุงเทพมหานคร",
            id: "Task 1",
            progress: 25,
            // dependencies: ["Task 0"],
            type: "timetask",
            project: "ProjectSample",
            displayOrder: 3,
            image: car
        },
        {
            start: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                4
            ),
            end: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                8,
                0,
                0
            ),
            startPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                4
            ).toString(),
            endPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                8,
                0,
                0
            ).toString(),
            name: "9กฬ7530 - กรุงเทพมหานคร",
            id: "Task 2",
            progress: 10,
            // dependencies: ["Task 1"],
            type: "timetask",
            project: "ProjectSample",
            displayOrder: 4,
            image: car
        },
        {
            start: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                8
            ),
            end: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                9,
                0,
                0
            ),
            startPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                8
            ).toString(),
            endPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                9,
                0,
                0
            ).toString(),
            name: "9กฬ7530 - กรุงเทพมหานคร",
            id: "Task 3",
            progress: 2,
            // dependencies: ["Task 2"],
            type: "timetask",
            project: "ProjectSample",
            displayOrder: 5,
            image: car
        },
        {
            start: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                8
            ),
            end: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                10
            ),
            startPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                8
            ).toString(),
            endPlanDate: new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                10
            ).toString(),
            name: "9กฬ7530 - กรุงเทพมหานคร",
            id: "Task 4",
            type: "timetask",
            progress: 70,
            // dependencies: ["Task 2"],
            project: "ProjectSample",
            displayOrder: 6,
            image: car
        }
    ];
    return tasks;
}

export function getStartEndDateForProject(tasks: Task[], projectId: string) {
    const projectTasks = tasks.filter((t) => t.project === projectId);
    let start = projectTasks[0].start;
    let end = projectTasks[0].end;

    for (let i = 0; i < projectTasks.length; i++) {
        const task = projectTasks[i];
        if (start.getTime() > task.start.getTime()) {
            start = task.start;
        }
        if (end.getTime() < task.end.getTime()) {
            end = task.end;
        }
    }
    return [start, end];
}

