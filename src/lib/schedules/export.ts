import { ScheduleItem } from "@/types/definitions";
import { DAY_LABELS_ES, DAY_ORDER } from "@/constants/schedule";
import { formatTime } from "@/utils/date.utils";

export async function exportScheduleToPDF(
  schedules: ScheduleItem[],
  userName?: string,
  userLastname?: string,
): Promise<void> {
  const pdfMake = (await import("pdfmake/build/pdfmake")).default;
  const pdfFonts = (await import("pdfmake/build/vfs_fonts")).default;
  (pdfMake as any).vfs = (pdfFonts as any).vfs;

  const columns = DAY_ORDER.map((day) => {
    const dayClasses = schedules.filter((s) => s.dayOfWeek === day);

    return {
      stack: [
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  text: DAY_LABELS_ES[day],
                  alignment: "center",
                  bold: true,
                  fontSize: 9,
                  color: "#555555",
                  fillColor: "#f4f4f6",
                  border: [false, false, false, false],
                  margin: [0, 4, 0, 4],
                },
              ],
            ],
          },
          layout: "noBorders",
          margin: [0, 0, 0, 8],
        },
        ...(dayClasses.length === 0
          ? [
              {
                text: "—",
                alignment: "center" as const,
                color: "#bbbbbb",
                fontSize: 10,
              },
            ]
          : dayClasses.map((s) => {
              const color = s.course.color ?? "#888888";
              const [r, g, b] = [1, 3, 5].map((i) =>
                parseInt(color.slice(i, i + 2), 16),
              );
              const bgHex = `#${[r, g, b]
                .map((v) =>
                  Math.round(v + (255 - v) * 0.88)
                    .toString(16)
                    .padStart(2, "0"),
                )
                .join("")}`;

              return {
                table: {
                  widths: [1, "*"],
                  body: [
                    [
                      {
                        text: "",
                        fillColor: color,
                        border: [false, false, false, false],
                      },
                      {
                        stack: [
                          {
                            text: `${formatTime(s.startTime)} – ${formatTime(s.endTime)}`,
                            fontSize: 8,
                            bold: true,
                            color,
                            margin: [0, 0, 0, 2],
                          },
                          {
                            text: s.course.name,
                            fontSize: 10,
                            bold: true,
                            color: "#1a1a1a",
                            margin: [0, 0, 0, 2],
                          },
                          {
                            text: s.course.teacher,
                            fontSize: 8,
                            color: "#777777",
                          },
                        ],
                        fillColor: bgHex,
                        border: [false, false, false, false],
                        margin: [6, 6, 6, 6],
                      },
                    ],
                  ],
                },
                layout: "noBorders",
                margin: [0, 0, 0, 7],
              };
            })),
      ],
    };
  });

  const fullName = [userName, userLastname].filter(Boolean).join(" ");

  const docDefinition = {
    pageOrientation: "landscape" as const,
    pageMargins: [32, 32, 32, 32] as [number, number, number, number],
    content: [
      {
        text: `Horario de ${fullName || "Estudiante"}`,
        fontSize: 18,
        bold: true,
        color: "#111111",
        margin: [0, 0, 0, 4],
      },
      {
        text: "Horario académico",
        fontSize: 10,
        color: "#888888",
        margin: [0, 0, 0, 20],
      },
      { columns, columnGap: 12 },
    ],
  };

  (pdfMake as any)
    .createPdf(docDefinition as any)
    .download(`horario-${fullName.toLowerCase().replace(/\s+/g, "-")}.pdf`);
}
