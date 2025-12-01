import { app } from "/scripts/app.js";

class ImageDoubleClickOpen extends EventTarget
{
	constructor()
	{
		super();
		this.overrideProcessMouseDown();
	}

	overrideProcessMouseDown()
	{
		const originalProcessMouseDown = LGraphCanvas.prototype.processMouseDown;
		const self = this;

		LGraphCanvas.prototype.processMouseDown = function(event)
		{
			const returnVal = originalProcessMouseDown.apply(this, arguments);
			self.handleMouseDown(event, this);
			return returnVal;
		};
	}

	handleMouseDown(event, canvas)
	{
		const { graph, pointer } = canvas;
		const { canvasX: x, canvasY: y } = event;
		const node = graph.getNodeOnPos(x, y, canvas.visible_nodes);
		if (!node || !(canvas.allow_interaction || node.flags.allow_interaction)) return;

		// const pos = [x - node.pos[0], y - node.pos[1]];
		const widget = node.getWidgetOnPos(x, y);

		if (node.imgs?.length && (widget?.constructor.name === "ImagePreviewWidget"))
		{
			pointer.onDoubleClick = () =>
			{
				let imageIndex = node.imageIndex ?? node.overIndex ?? 0;
				const imageSrc = node.imgs[imageIndex].src;
				window.open(imageSrc, '_blank');
			};
		}
	}
}

export const imageDoubleClickOpen = new ImageDoubleClickOpen();
window.imageDoubleClickOpen = imageDoubleClickOpen;