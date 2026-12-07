class ParticleSystem {
    private canvas: HTMLCanvasElement;
    private renderCtx: CanvasRenderingContext2D;
    private initialPoints: number[][] = [
        [95, 98],
        [287, 288],
        [172, 81]
    ];
    private points: number[][] = [];
    private targets: number[][] = [];
    private velocities: number[] = [];
    private triangles = [
        [0, 1, 2]
    ];
    private tick: number = 0;
    private interval: number = 0;
    private fpsMeasure?: Date;

    constructor() {
        this.canvas = document.getElementById('mesh') as HTMLCanvasElement;
        this.renderCtx = this.canvas.getContext('2d')!;
        this.points = [...this.initialPoints];
        this.onAnimation();
    }

    onAnimation() {
        if (!this.interval) {
            //determining fps before animating
            if (!this.fpsMeasure)
                this.fpsMeasure = new Date();
            else {
                const diff = new Date().getTime() - this.fpsMeasure.getTime();
                // target 30fps (33.3ms)
                if (diff >= 33)
                    this.interval = this.tick;
            }
        }

        if (this.interval && this.tick >= this.interval) {
            this.setCanvasSize();
            this.mutatePoints();
            this.draw();
            this.tick = 0;
        }
        this.tick++;
        window.requestAnimationFrame(() => this.onAnimation());
    }

    setCanvasSize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    mutatePoints(): void {
        for (let i = 0; i < this.points.length; i++) {
            const point = this.points[i];
            let target = this.targets[i];
            if (!target || this.isAtTarget(point, target)) {
                // has reached destination or not setup yet, pick new target
                target = this.pickTarget(this.initialPoints[i]);
                this.targets[i] = target;
                this.velocities[i] = Math.random() * .3;
            }
            this.points[i] = [
                this.approach(point[0], target[0], this.velocities[i]),
                this.approach(point[1], target[1], this.velocities[i])
            ]
        }
    }

    isAtTarget(point: number[], target: number[]) {
        const diffX = point[0] - target[0];
        if (diffX < 3 && diffX > -3)
            return true;
        const diffY = point[1] - target[1];
        return diffY < 3 && diffY > -3;
    }

    pickTarget(point: number[]): number[] {
        const maxDeviation = 30;
        return [
            point[0] + Math.floor(Math.random() * maxDeviation) - (maxDeviation / 2),
            point[1] + Math.floor(Math.random() * maxDeviation) - (maxDeviation / 2)
        ]
    }

    approach(curr: number, target: number, velocity: number) {
        return curr > target ? curr - velocity : curr + velocity;
    }

    draw() {
        this.renderCtx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.renderCtx.strokeStyle = 'rgba(255,255,255,.2)';
        this.renderCtx.lineWidth = 1;
        this.renderCtx.fillStyle = 'rgba(255,255,255,.05)';
        for (let tri of this.triangles) {
            const point1 = this.transform(this.points[tri[0]]);
            this.renderCtx.moveTo(point1[0], point1[1]);
            const point2 = this.transform(this.points[tri[1]]);
            this.renderCtx.lineTo(point2[0], point2[1]);
            this.renderCtx.stroke();
            const point3 = this.transform(this.points[tri[2]]);
            this.renderCtx.lineTo(point3[0], point3[1]);
            this.renderCtx.stroke();
            this.renderCtx.lineTo(point1[0], point1[1]);
            this.renderCtx.stroke();
            this.renderCtx.fill();
        }
    }

    transform(point: number[]): number[] {
        return [this.canvas.width - point[0], this.canvas.height - point[1]]
    }
}

(window as any).ps = new ParticleSystem();