"use client";
import { useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { rice } from "./registry";
export default function Benchmark() {
  const [errors, change] = useState(true);
  const metric = (v: number) => (errors ? Math.round(2250 * (1 - v / 100)) : v);
  const data = rice.map(([name, a, b]) => ({
    name,
    VGG16: metric(a),
    Swin: metric(b),
  }));
  return (
    <div className="bench">
      <h4>Class by class</h4>
      <p>
        Each variety contributes 2,250 test images. Choose an error count to see
        where a small percentage difference matters most.
      </p>
      <div className="nodes">
        <button aria-pressed={errors} onClick={() => change(true)}>
          Errors
        </button>
        <button aria-pressed={!errors} onClick={() => change(false)}>
          Accuracy (%)
        </button>
      </div>
      <div style={{ height: 310, width: "100%" }}>
        <ResponsiveContainer initialDimension={{width:600,height:310}} width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 16, right: 16 }}
          >
            <CartesianGrid horizontal={false} stroke="var(--edge)" />
            <XAxis type="number" stroke="var(--muted)" fontSize={12} />
            <YAxis
              width={78}
              type="category"
              dataKey="name"
              fontSize={12}
              stroke="var(--muted)"
            />
            <Tooltip
              cursor={false}
              contentStyle={{
                background: "var(--bg)",
                borderColor: "var(--edge)",
              }}
            />
            <Bar
              dataKey="VGG16"
              fill="var(--muted)"
              isAnimationActive={false}
            />
            <Bar dataKey="Swin" fill="#5678ff" isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <small>Grey / VGG16　 Blue / Swin-T</small>
      <details>
        <summary>View values</summary>
        <table>
          <thead>
            <tr>
              <th>Variety</th>
              <th>VGG16</th>
              <th>Swin-T</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.name}>
                <td>{d.name}</td>
                <td>{d.VGG16}</td>
                <td>{d.Swin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

